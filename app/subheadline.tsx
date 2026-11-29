"use client";

import { useEffect, useState } from "react";
import { useVisitor } from "./flagsmith";

const CURRENT_WORDING = "Start your free trial of Acme.";
const NEW_WORDING = "Try Acme for free.";

// The one line under the heading. Visitors get whichever version the test
// assigns them; until that arrives (or if it never does) they see the current one.
export default function Subheadline({ preview = false }: { preview?: boolean }) {
  const visitor = useVisitor();
  const [wording, setWording] = useState(preview ? NEW_WORDING : CURRENT_WORDING);

  useEffect(() => {
    if (preview || !visitor) return;
    const flag = visitor.flagsmith.getExperimentFlag("signup_demo__signup_subheadline");
    setWording(flag?.enabled && flag.variant === "try_for_free" ? NEW_WORDING : CURRENT_WORDING);
  }, [visitor, preview]);

  return <p className="sub">{wording}</p>;
}
