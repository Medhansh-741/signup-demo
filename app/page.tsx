"use client";

import { useEffect, useState } from "react";
import SignupForm from "./signup-form";
import { useVisitor } from "./flagsmith";

const HEADLINE_FLAG = "signup_demo__short_headline";

// Previews pin the new version from the address bar so it shows before
// Flagsmith has loaded.
function previewVariant(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("variant") === "short";
}

export default function Home() {
  const visitor = useVisitor();
  const [preview, setPreview] = useState(false);
  const [short, setShort] = useState(false);

  useEffect(() => {
    setPreview(previewVariant());
  }, []);

  useEffect(() => {
    if (preview || !visitor) return;
    const flag = visitor.flagsmith.getExperimentFlag(HEADLINE_FLAG);
    setShort(flag?.variant === "short");
  }, [visitor, preview]);

  const showShort = preview || short;

  return (
    <main>
      {showShort ? (
        <>
          <h1>Sign up free</h1>
          <p className="sub">Takes a minute. No card needed.</p>
        </>
      ) : (
        <>
          <h1>Create your account</h1>
          <p className="sub">Start your free trial of Acme.</p>
        </>
      )}
      <SignupForm />
    </main>
  );
}
