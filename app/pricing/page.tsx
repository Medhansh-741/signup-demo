"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useVisitor } from "../flagsmith";

const plans = [
  { name: "Starter", price: 9, blurb: "For solo makers getting started." },
  { name: "Team", price: 29, blurb: "For small teams working together." },
  { name: "Business", price: 79, blurb: "For growing companies that need more." },
];

const FLAG = "signup_demo__yearly_price_v2";

export default function Pricing() {
  const visitor = useVisitor();
  const [variant, setVariant] = useState<string | null>(null);

  useEffect(() => {
    // A preview link shows the new version straight away, no waiting.
    const fromUrl = new URLSearchParams(window.location.search).get("variant");
    if (fromUrl) {
      setVariant(fromUrl);
      return;
    }
    // Otherwise stay on the current version until the flag arrives.
    if (visitor) {
      const flag = visitor.flagsmith.getExperimentFlag(FLAG);
      setVariant(flag?.variant ?? null);
    }
  }, [visitor]);

  const yearly = variant === "yearly";

  function onBuy(price: number) {
    visitor?.flagsmith.trackEvent("buy_clicked");
    visitor?.flagsmith.trackEvent("buy_clicked", { value: price });
  }

  return (
    <main className="wide">
      <h1>Plans and pricing</h1>
      <p className="sub">Simple monthly pricing. Cancel any time.</p>
      <div className="plans">
        {plans.map((plan) => (
          <section className="plan" key={plan.name}>
            <h2>{plan.name}</h2>
            <p className="price">
              ${plan.price}
              <span> / month</span>
            </p>
            {yearly && (
              <p className="yearly">
                or ${(plan.price * 12 * 0.8).toFixed(2)} / year
                <span> — save 20%</span>
              </p>
            )}
            <p className="blurb">{plan.blurb}</p>
            <Link className="buy" href="/" onClick={() => onBuy(plan.price)}>
              Buy
            </Link>
          </section>
        ))}
      </div>
      <p className="back">
        <Link href="/">Back to sign up</Link>
      </p>
    </main>
  );
}
