"use client";

import { useState } from "react";
import { useVisitor } from "./flagsmith";

export default function SignupForm() {
  const visitor = useVisitor();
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
      <button type="submit">Get started free</button>
    </form>
  );
}
