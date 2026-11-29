"use client";

import { useEffect, useState } from "react";
import { previewVariant, useVisitor } from "./flagsmith";

const EXPERIMENT_FLAG = "signup_demo__button_text";
const NEW_VARIANT = "try_it_free";
const CURRENT_LABEL = "Get started free";
const NEW_LABEL = "Try it free";

export default function SignupForm() {
  const visitor = useVisitor();
  const [done, setDone] = useState(false);
  const [variant, setVariant] = useState<string | null>(null);

  // Previews show the new version from the address alone; otherwise read the
  // experiment flag once Flagsmith has loaded. Until then, the current version
  // shows, so the page is never empty.
  useEffect(() => {
    const fromUrl = previewVariant();
    if (fromUrl) {
      setVariant(fromUrl);
      return;
    }
    if (visitor) {
      setVariant(visitor.flagsmith.getExperimentFlag(EXPERIMENT_FLAG)?.variant ?? null);
    }
  }, [visitor]);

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
      <button type="submit">{variant === NEW_VARIANT ? NEW_LABEL : CURRENT_LABEL}</button>
    </form>
  );
}
