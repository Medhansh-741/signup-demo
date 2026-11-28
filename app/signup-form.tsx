"use client";

import { useEffect, useState } from "react";
import { useVisitor } from "./flagsmith";

const EXPERIMENT_FLAG = "signup_demo__short_form";

export default function SignupForm() {
  const visitor = useVisitor();
  const [done, setDone] = useState(false);
  const [shortForm, setShortForm] = useState(false);

  // Preview links can force the new version: /?variant=short
  const forcedShort =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("variant") === "short";

  useEffect(() => {
    if (forcedShort) {
      setShortForm(true);
      return;
    }
    if (!visitor) return;
    try {
      const flag = visitor.flagsmith.getExperimentFlag(EXPERIMENT_FLAG);
      setShortForm(flag?.variant === "short");
    } catch (err) {
      console.error("experiment flag failed", err);
    }
  }, [visitor, forcedShort]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // The experiment metric: counted once per visitor who completes signup.
    visitor?.flagsmith.trackEvent("signup_completed");
    await visitor?.flagsmith.flushEvents();
    setDone(true);
  }

  if (done) return <p className="done">You&apos;re in. Check your inbox.</p>;

  if (shortForm) {
    return (
      <form onSubmit={onSubmit}>
        <label>Work email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        <button type="submit">Create account</button>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <label>Full name<input name="name" required /></label>
      <label>Work email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      <label>Company<input name="company" required /></label>
      <label>Phone<input name="phone" type="tel" required /></label>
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
