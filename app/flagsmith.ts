"use client";

import flagsmith from "@flagsmith/flagsmith";
import { useEffect, useState } from "react";

type Visitor = { id: string; flagsmith: typeof flagsmith };

// Public client-side environment key (safe to expose in the browser). Falls back
// to the project's environment so local previews work without a .env file.
const ENVIRONMENT_ID =
  process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_ID || "9vYGwPin8QkJ4osy8JrMbm";

// Experiments join exposures and conversions per identity, so every visitor
// gets a stable anonymous id kept in localStorage.
function visitorId(): string {
  const key = "acme_visitor_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = "visitor-" + crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}

let ready: Promise<Visitor> | null = null;

function init(): Promise<Visitor> {
  if (!ready) {
    const id = visitorId();
    ready = flagsmith
      .init({
        environmentID: ENVIRONMENT_ID,
        identity: id,
        enableEvents: true,
      })
      .then(() => ({ id, flagsmith }));
  }
  return ready;
}

/** Flagsmith, initialised for this visitor. null until flags have loaded. */
export function useVisitor(): Visitor | null {
  const [visitor, setVisitor] = useState<Visitor | null>(null);
  useEffect(() => {
    init().then(setVisitor).catch((err) => console.error("flagsmith init failed", err));
  }, []);
  return visitor;
}

/**
 * Preview override: ?variant=<key> in the address shows that version straight
 * away, without waiting for Flagsmith.
 */
export function previewVariant(): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get("variant");
}
