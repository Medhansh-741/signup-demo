"use client";

import { useState } from "react";
import { useVariant, useVisitor } from "./flagsmith";

export default function SignupForm() {
  const visitor = useVisitor();
  const variant = useVariant("signup_demo__bold_signup_button");
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // The experiment metric: counted once per visitor who completes signup.
    visitor?.flagsmith.trackEvent("signup_completed");
    await visitor?.flagsmith.flushEvents();
    setDone(true);
  }

  if (done) return <p className="done">You&apos;re in. Check your inbox.</p>;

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
      <button type="submit" className={variant === "bold" ? "bold-cta" : undefined}>
        Create account
      </button>
    </form>
  );
}
