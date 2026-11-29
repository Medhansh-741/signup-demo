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

let ready: Promise<Visitor> | null = null;

function init(): Promise<Visitor> {
  if (!ready) {
    const id = visitorId();
    ready = flagsmith
      .init({
        environmentID: process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_ID!,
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
 * Variant of an experiment flag for this visitor (e.g. "bold"), or null when
 * they're on the current version. ?variant=... overrides it so previews work.
 */
export function useVariant(flagName: string): string | null {
  const visitor = useVisitor();
  const [override, setOverride] = useState<string | null>(null);
  useEffect(() => {
    setOverride(new URLSearchParams(window.location.search).get("variant"));
  }, []);
  if (override) return override;
  if (!visitor) return null;
  return visitor.flagsmith.getExperimentFlag(flagName)?.variant ?? null;
}
