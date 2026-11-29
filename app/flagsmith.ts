"use client";

import flagsmith from "@flagsmith/flagsmith";
import { useEffect, useState } from "react";

type Visitor = { id: string; flagsmith: typeof flagsmith };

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

// Public client-side key: safe to ship in the browser bundle.
const ENVIRONMENT_ID =
  process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_ID || "9vYGwPin8QkJ4osy8JrMbm";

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
