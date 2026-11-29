"use client";

import { useEffect, useRef, useState } from "react";
import { useVisitor } from "./flagsmith";

const EXPERIMENT = "signup_demo__short_form";

export default function SignupForm() {
  const visitor = useVisitor();
  const [done, setDone] = useState(false);
  const [short, setShort] = useState<boolean | null>(null);
  const errored = useRef(false);

  useEffect(() => {
    if (!visitor) return;
    // Preview links can ask for the new version directly.
    const forced = new URLSearchParams(window.location.search).get("variant");
    if (forced === "short") {
      setShort(true);
      return;
    }
    const flag = visitor.flagsmith.getExperimentFlag(EXPERIMENT);
    setShort(flag?.variant === "short");
  }, [visitor]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // The experiment metric: counted once per visitor who completes signup.
    visitor?.flagsmith.trackEvent("signup_completed");
    await visitor?.flagsmith.flushEvents();
    setDone(true);
  }

  // The watch-out metric: counted once per visitor who hits a validation error.
  function onInvalid() {
    if (errored.current) return;
    errored.current = true;
    visitor?.flagsmith.trackEvent("signup_error");
    visitor?.flagsmith.flushEvents();
  }

  if (done) return <p className="done">You&apos;re in. Check your inbox.</p>;
  if (short === null) return null;

  return (
    <form onSubmit={onSubmit} onInvalid={onInvalid}>
      <label>Full name<input name="name" required /></label>
      <label>Work email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      {!short && (
        <label>Company<input name="company" required /></label>
      )}
      {!short && (
        <label>Phone<input name="phone" type="tel" required /></label>
      )}
      <label>
        Team size
        <select name="team" required defaultValue="">
          <option value="" disabled>Choose…</option>
          <option>1–10</option>
          <option>11–50</option>
          <option>51+</option>
        </select>
      </label>
      <button type="submit">Create account</button>
    </form>
  );
}
