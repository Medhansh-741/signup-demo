"use client";

import { useState } from "react";
import { useVisitor } from "./flagsmith";

export default function SignupForm() {
  const visitor = useVisitor();
  const [done, setDone] = useState(false);

  function trackError() {
    visitor?.flagsmith.trackEvent("signup_error");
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
    <form onSubmit={onSubmit}>
      <label>Full name<input name="name" required onInvalid={trackError} /></label>
      <label>Work email<input name="email" type="email" required onInvalid={trackError} /></label>
      <label>Password<input name="password" type="password" required onInvalid={trackError} /></label>
      <button type="submit">Get started free</button>
    </form>
  );
}
