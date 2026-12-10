"use client";
import { useState, type ReactNode } from "react";
import { inCategory, money, autoshipCents, AUTOSHIP_INTERVALS, YEARLY, EXPEDITE_CENTS, canExpedite, FREE_SHIP_THRESHOLD_CENTS } from "@/lib/shop";
import { PDP_EXTRAS, REVIEWS } from "@/lib/pdpExtras";
import { useCart } from "./CartProvider";

// children (the kit's Accepts / Not for lines) render just under the Add to cart row.
export default function ProductBuy({ category, children }: { category: string; children?: ReactNode }) {
  const items = inCategory(category);
  const [sku, setSku] = useState(items[0]?.sku || "");
  const [qty, setQty] = useState(1);
  const [plan, setPlan] = useState<"once" | "auto" | "year">("once");
  const [interval, setInterval] = useState("month");
  const [expedite, setExpedite] = useState(false);
  const { add, count, setOpen } = useCart();
  const x = PDP_EXTRAS[category];

  const sel = items.find((p) => p.sku === sku) || items[0];
  const canExp = canExpedite(sel.sku);
  const unit = plan === "auto" ? autoshipCents(sel.cents) : sel.cents;   // yearly = full price
  const total = unit * qty + (canExp && expedite ? EXPEDITE_CENTS : 0);
  const addIt = () => add(sku, { qty, interval: plan === "auto" ? interval : plan === "year" ? YEARLY : null, expedite: canExp && expedite });

  return (
    <div className="buybox">
      <div className="buy-price">
        {money(unit)}{plan === "auto" && <span className="buy-was">{money(sel.cents)}</span>}
        <span className="buy-per">{plan === "auto" ? " / delivery" : plan === "year" ? " / year" : " each"}</span>
      </div>
      {x?.includes && <p className="buy-includes">{x.includes}</p>}

      <fieldset className={"buy-sizes" + (items.every((p) => p.size.length <= 11) ? " buy-sizes-compact buy-sizes-grid" : "")}>
        <legend>Choose a size</legend>
        {items.map((p) => (
          <label key={p.sku} className={"buy-size" + (p.sku === sku ? " on" : "")}>
            <input type="radio" name="size" value={p.sku} checked={p.sku === sku} onChange={() => setSku(p.sku)} />
            <span className="bs-name">{p.size}{x?.bestValue === p.size && <span className="bs-badge">Best value</span>}{x?.bestFor?.[p.size] && <small className="bs-hint">{x.bestFor[p.size]}</small>}</span>
            <span className="bs-price">{money(plan === "auto" ? autoshipCents(p.cents) : p.cents)}</span>
          </label>
        ))}
      </fieldset>

      <fieldset className="buy-plan">
        <legend>Delivery</legend>
        <label className={"buy-opt" + (plan === "once" ? " on" : "")}>
          <input type="radio" name="plan" checked={plan === "once"} onChange={() => setPlan("once")} />
          <span className="bo-main">One-time purchase</span>
          <span className="bo-sub">Ship once</span>
        </label>
        <label className={"buy-opt" + (plan === "auto" ? " on" : "")}>
          <input type="radio" name="plan" checked={plan === "auto"} onChange={() => setPlan("auto")} />
          <span className="bo-main">Auto-ship · {money(autoshipCents(sel.cents))} each</span>
          <span className="bo-sub">Save 20% · cancel anytime</span>
        </label>
        <label className={"buy-opt buy-opt-year" + (plan === "year" ? " on" : "")}>
          <input type="radio" name="plan" checked={plan === "year"} onChange={() => setPlan("year")} />
          <span className="bo-main">Yearly refill · {money(sel.cents)} each</span>
          <span className="bo-sub">Ships every 12 months · cancel anytime</span>
        </label>
        {plan === "year" && (
          <p className="buy-year-note">Most offices only need one kit a year. Set it once and we&rsquo;ll send your next kit every 12 months at today&rsquo;s price, with a reminder before each one ships.</p>
        )}
        {plan === "auto" && (
          <label className="buy-freq">
            <span>Delivery frequency</span>
            <select value={interval} onChange={(e) => setInterval(e.target.value)}>
              {AUTOSHIP_INTERVALS.map((i) => (<option key={i.key} value={i.key}>{i.label}</option>))}
            </select>
          </label>
        )}
      </fieldset>

      {canExp && (
        <label className={"buy-exp" + (expedite ? " on" : "")}>
          <input type="checkbox" checked={expedite} onChange={(e) => setExpedite(e.target.checked)} />
          <span>
            <b>⚡ Add expedited service (+{money(EXPEDITE_CENTS)})</b>
            <small>Rush shipping out and priority destruction with a faster Certificate of Destruction.</small>
          </span>
        </label>
      )}

      <div className="buy-row">
        <div className="buy-qty">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
          <span>{qty}</span>
          <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity">+</button>
        </div>
        <button className="btn btn-primary buy-add" onClick={addIt}>
          Add to cart · {money(total)}
        </button>
      </div>
      {children}

      <ul className="buy-trust">
        <li>{sel.cents < FREE_SHIP_THRESHOLD_CENTS ? "Free shipping over $50" : category === "medication-onsite" ? "Free shipping" : "Shipping included both ways"}</li>
        {(x?.trust || ["Certificate of Destruction", "No contract"]).map((t) => <li key={t}>{t}</li>)}
      </ul>

      <div className="buy-reviews" aria-label="Customer reviews">
        {REVIEWS.map((r) => (
          <figure key={r.who} className="buy-review">
            <span className="br-stars" aria-label="5 out of 5 stars">★★★★★</span>
            <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption>{r.who}</figcaption>
          </figure>
        ))}
      </div>

      {/* Phone-only sticky bar (replaces the generic MobileCTA on kit pages). Holds the cart button too, so the
          floating cart pill never covers the size prices. Its Add to cart works from the start for the size and
          delivery already selected (ads plan W3, 2026-11-07): on phones the in-page button sits below the first screen,
          and the old "Choose size & buy" only jumped to the box the visitor was already looking at. Adding opens the
          cart, which shows the size. */}
      <div className="mcta pdp-mcta" role="navigation" aria-label="Quick actions">
        <button type="button" className="mcta-primary" onClick={addIt} data-cta="pdp_sticky_add">Add to cart · {money(total)}</button>
        <a className="mcta-secondary" href="tel:5019042929">Call</a>
        <button type="button" className="mcta-cart" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5h2l2.2 11.2a1.6 1.6 0 001.6 1.3h7.8a1.6 1.6 0 001.6-1.3L21 8H7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><circle cx="10" cy="21" r="1.4" fill="currentColor" /><circle cx="18" cy="21" r="1.4" fill="currentColor" /></svg>
          {count > 0 && <span className="mcta-cart-n">{count}</span>}
        </button>
      </div>
    </div>
  );
}
