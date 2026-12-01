// Cold-email first-order codes: 10% off, once, first-time customers only — one code per industry campaign so the
// order (Stripe promotion code → orders) shows which outbound sequence produced it. Checkout already accepts codes
// (allow_promotion_codes). GET ?setup creates the coupon + codes (idempotent; fixed codes only). Env: STRIPE_SECRET_KEY.

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });

const COUPON_ID = "outbound-10";
export const OUTBOUND_CODES = {
  dental: "DENTAL10",
  "independent-pharmacy": "PHARMACY10",
  veterinary: "VET10",
  "nursing-homes": "LTC10",
  asc: "ASC10",
  "home-health": "HOMEHEALTH10",
  ncia: "NCIA10",
  default: "EASYRX10",
};
const EXPIRES = "2027-06-30";
// [coupon id, % off, code, name] for association member programs (every order, no expiry).
const AFFINITY_CODES = [
  ["nsa-affinity-20", 20, "NSA20", "NSA members 20% off"],
  ["wms-affinity-10", 10, "WMS10", "Wyoming Medical Society members 10% off"],
  ["noma-affinity-10", 10, "NOMA10", "Nevada Osteopathic (NOMA) members 10% off"],
  ["ohioshelter-affinity-10", 10, "OHIOSHELTER10", "Ohio Animal Welfare Federation members 10% off"],
  ["mdha-affinity-10", 10, "MDHA10", "Missouri Dental Hygienists' Association members 10% off"],
  ["utahmed-affinity-10", 10, "UTAHMED10", "Utah members 10% off"],
  ["papharm-affinity-10", 10, "PAPHARM10", "Pennsylvania pharmacy members 10% off"],
];

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  if (!url.searchParams.get("setup")) return json({ ok: true, codes: OUTBOUND_CODES, configured: !!env.STRIPE_SECRET_KEY });
  if (!env.STRIPE_SECRET_KEY) return json({ ok: false, error: "STRIPE_SECRET_KEY not set" }, 400);
  const sH = { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, "Content-Type": "application/x-www-form-urlencoded", "Stripe-Version": "2024-06-20" };
  const out = {};
  const cf = new URLSearchParams({ id: COUPON_ID, percent_off: "10", duration: "once", name: "Cold email 10% off first order" });
  const cr = await fetch("https://api.stripe.com/v1/coupons", { method: "POST", headers: sH, body: cf.toString() });
  out.coupon = cr.ok ? "created" : (await cr.json()).error?.code || "exists";
  for (const code of Object.values(OUTBOUND_CODES)) {
    const pf = new URLSearchParams({ coupon: COUPON_ID, code, "restrictions[first_time_transaction]": "true", expires_at: String(Math.floor(new Date(EXPIRES + "T23:59:59Z").getTime() / 1000)) });
    const pr = await fetch("https://api.stripe.com/v1/promotion_codes", { method: "POST", headers: sH, body: pf.toString() });
    out[code] = pr.ok ? "created" : (await pr.json()).error?.message?.slice(0, 80) || "exists";
  }
  // Association affinity codes: reusable member discounts (not first-order-only).
  for (const [cid, pct, code, label] of AFFINITY_CODES) {
    const ac = await fetch("https://api.stripe.com/v1/coupons", { method: "POST", headers: sH, body: new URLSearchParams({ id: cid, percent_off: String(pct), duration: "once", name: label }).toString() });
    out[cid] = ac.ok ? "created" : JSON.stringify((await ac.json()).error).slice(0, 200);
    const ap = await fetch("https://api.stripe.com/v1/promotion_codes", { method: "POST", headers: sH, body: new URLSearchParams({ coupon: cid, code }).toString() });
    out[code] = ap.ok ? "created" : (await ap.json()).error?.message?.slice(0, 80) || "exists";
  }
  return json({ ok: true, result: out });
}
