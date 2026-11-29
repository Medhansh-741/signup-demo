"use client";

import { useEffect, useRef, useState } from "react";
import { useVisitor } from "./flagsmith";

// A/B test: "short" drops company, phone and team size from the form.
const FLAG = "signup_demo__short_form";
const VARIANT = "short";

export default function SignupForm() {
  const visitor = useVisitor();
  const [done, setDone] = useState(false);
  // Show the current version until we know the visitor is in the new one.
  const [showShort, setShowShort] = useState(false);
  const tracked = useRef({ started: false, errored: false });

  useEffect(() => {
    // Previews ask for the new version in the address and must not wait for Flagsmith.
    const forced = new URLSearchParams(window.location.search).get("variant");
    if (forced === VARIANT) {
      setShowShort(true);
      return;
    }
    if (!visitor) return;
    const flag = visitor.flagsmith.getExperimentFlag(FLAG);
    setShowShort(flag?.variant === VARIANT);
  }, [visitor]);

  function onFormStart() {
    if (tracked.current.started) return;
    tracked.current.started = true;
    visitor?.flagsmith.trackEvent("form_started");
  }

  // The browser blocks the submit on a bad field, so count the first complaint.
  function onFieldInvalid() {
    if (tracked.current.errored) return;
    tracked.current.errored = true;
    visitor?.flagsmith.trackEvent("form_error");
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // The experiment metric: counted once per visitor who completes signup.
    visitor?.flagsmith.trackEvent("signup_completed");
    await visitor?.flagsmith.flushEvents();
    setDone(true);
  }

  if (done) return <p className="done">You&apos;re in. Check your inbox.</p>;

  return (
    <form onSubmit={onSubmit} onFocus={onFormStart}>
      <label>Full name<input name="name" required onInvalid={onFieldInvalid} /></label>
      <label>Work email<input name="email" type="email" required onInvalid={onFieldInvalid} /></label>
      <label>Password<input name="password" type="password" required onInvalid={onFieldInvalid} /></label>
      {!showShort && (
        <>
          <label>Company<input name="company" required onInvalid={onFieldInvalid} /></label>
          <label>Phone<input name="phone" type="tel" required onInvalid={onFieldInvalid} /></label>
          <label>
            Team size
            <select name="team" required defaultValue="" onInvalid={onFieldInvalid}>
              <option value="" disabled>Choose…</option>
              <option>1–10</option>
              <option>11–50</option>
              <option>51+</option>
            </select>
          </label>
        </>
      )}
      <button type="submit">Get started free</button>
    </form>
  );
}
