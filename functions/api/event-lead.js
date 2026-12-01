// Trade-show lead capture. A booth visitor scans the QR → fills the short form → we (1) save the lead to the
// portal DB (source=events, campaign=<show>, ICP), (2) upsert them in HubSpot, (3) email their 10%-off coupon,
// and (4) return the code so the page shows it instantly. They then flow into Customer.io nurture like any lead.
// GET ?setup creates the two Stripe promo codes (10% off, first-order, 30-day). Env: STRIPE_SECRET_KEY,
// PORTAL_SUPABASE_SERVICE_KEY, HUBSPOT_PRIVATE_TOKEN, RESEND_API_KEY + RESEND_FROM.

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, GET, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
export function onRequestOptions() { return new Response(null, { headers: CORS }); }

const SHOWS = {
  "iveccs":    { name: "IVECCS 2026",         city: "Savannah, GA", icp: "Veterinary & equine",     code: "IVECCS10",   expires: "2026-10-17" },
  "ems-world": { name: "EMS World Expo 2026",  city: "Orlando, FL",  icp: "EMS & fire departments", code: "EMSWORLD10", expires: "2026-11-01" },
  "aahp":      { name: "2026 AAHP",            city: "Little Rock, AR", icp: "Pharmacy & health systems", code: "AAHP10", expires: "2026-11-22" },
  "arkansas-stop-overdose-summit": { name: "2026 Arkansas Stop Overdose Summit", city: "Fort Smith, AR", icp: "Overdose prevention & medication disposal", code: "STOPOD10", expires: "2026-12-17" },
  "ashp-midyear": { name: "2026 ASHP Midyear Clinical Meeting & Exhibition", city: "Orlando, FL", icp: "Health-system pharmacy", code: "ASHP10", expires: "2027-01-08",
                    repCodes: { rick: "ASHPRICK", chuck: "ASHPCHUCK", william: "ASHPWILLIAM" } },
  // Evergreen business cards (/rep/<key> → /connect/): permanent per-person codes, no expiry.
  "card": { name: "Easy Rx Cycle", city: "", icp: null, code: "FIRST10", expires: null, generic: true,
            repCodes: { rick: "RICK10", chuck: "CHUCK10", william: "WILLIAM10" } },
  "chicago-midwinter-2027": { name: "Chicago Midwinter 2027", city: "Chicago, IL", icp: "Dental practices & groups", code: "CDS10", expires: "2027-03-29" },
  "apha-2027": { name: "APhA2027", city: "Charlotte, NC", icp: "Pharmacists & pharmacy teams", code: "APHA10", expires: "2027-04-22" },
  "asca-2027": { name: "ASCA 2027", city: "Orlando, FL", icp: "Ambulatory surgery centers", code: "ASCA10", expires: "2027-05-03" },
  "iveccs-2027": { name: "IVECCS 2027", city: "Grapevine, TX", icp: "Veterinary & equine", code: "IVECCS27", expires: "2027-10-12" },
  "ncpa-2027": { name: "NCPA 2027", city: "San Antonio, TX", icp: "Independent pharmacies", code: "NCPA10", expires: "2027-10-28" },
};
// Booth staff. Each person's business card QR opens the show page with ?rep=<key>; the visitor then gets that person's
// own code (show.repCodes), so the lead (quote_requests.utm.rep → deal owner) and the eventual order (orders.promo_code →
// rep_codes table) are both credited to them. The portal trigger assign_rep_owner() reads rep_codes.
const REPS = {
  rick:    { name: "Rick Dovers",   first: "Rick",    email: "rick@easyrxcycle.com" },
  chuck:   { name: "Chuck Miller",  first: "Chuck",   email: "chuck@easyrxcycle.com" },
  william: { name: "William Doxey", first: "William", email: "william@easyrxcycle.com" },
};
const COUPON_ID = "tradeshow-10";   // 10% off, once — shared by every show promo code

// ---- GET ?setup : create the shared coupon + the two show promo codes (idempotent) ----
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  if (!url.searchParams.get("setup")) return json({ ok: true, configured: { stripe: !!env.STRIPE_SECRET_KEY, hubspot: !!env.HUBSPOT_PRIVATE_TOKEN, resend: !!(env.RESEND_API_KEY && env.RESEND_FROM), supabase: !!env.PORTAL_SUPABASE_SERVICE_KEY } });
  if (!env.STRIPE_SECRET_KEY) return json({ ok: false, error: "STRIPE_SECRET_KEY not set" }, 400);
  const sH = { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, "Content-Type": "application/x-www-form-urlencoded", "Stripe-Version": "2024-06-20" };
  const out = {};
  // Create the coupon (ignore "already exists").
  const cf = new URLSearchParams({ id: COUPON_ID, percent_off: "10", duration: "once", name: "Trade Show 10% off" });
  const cr = await fetch("https://api.stripe.com/v1/coupons", { method: "POST", headers: sH, body: cf.toString() });
  out.coupon = cr.ok ? "created" : (await cr.json()).error?.code || "exists";
  // Create a promotion code per show.
  for (const [slug, s] of Object.entries(SHOWS)) {
    const exp = s.expires ? { expires_at: String(Math.floor(new Date(s.expires + "T23:59:59Z").getTime() / 1000)) } : {};
    if (!s.generic) {
      const pf = new URLSearchParams({ coupon: COUPON_ID, code: s.code, "restrictions[first_time_transaction]": "true", ...exp });
      const pr = await fetch("https://api.stripe.com/v1/promotion_codes", { method: "POST", headers: sH, body: pf.toString() });
      out[s.code] = pr.ok ? "created" : (await pr.json()).error?.message?.slice(0, 80) || "exists";
    }
    for (const [rep, rc] of Object.entries(s.repCodes || {})) {
      const rf = new URLSearchParams({ coupon: COUPON_ID, code: rc, "restrictions[first_time_transaction]": "true", ...exp, "metadata[kind]": "rep", "metadata[rep]": rep, "metadata[show]": slug });
      const rr = await fetch("https://api.stripe.com/v1/promotion_codes", { method: "POST", headers: sH, body: rf.toString() });
      out[rc] = rr.ok ? "created" : (await rr.json()).error?.message?.slice(0, 80) || "exists";
    }
  }
  // Public first-order code for Google Merchant Center promotions (approved Oct 24, 2026): FIRST10, 10% off,
  // one use per new customer, through Dec 31, 2026 (Central).
  const ff = new URLSearchParams({ id: "first-order-10", percent_off: "10", duration: "once", name: "First order 10% off" });
  const fr = await fetch("https://api.stripe.com/v1/coupons", { method: "POST", headers: sH, body: ff.toString() });
  out.firstCoupon = fr.ok ? "created" : (await fr.json()).error?.code || "exists";
  const fp = new URLSearchParams({ coupon: "first-order-10", code: "FIRST10", "restrictions[first_time_transaction]": "true", expires_at: String(Math.floor(new Date("2027-01-01T05:59:59Z").getTime() / 1000)) });
  const fpr = await fetch("https://api.stripe.com/v1/promotion_codes", { method: "POST", headers: sH, body: fp.toString() });
  out.FIRST10 = fpr.ok ? "created" : (await fpr.json()).error?.message?.slice(0, 80) || "exists";
  return json({ ok: true, result: out });
}

export async function onRequestPost({ request, env }) {
  let d; try { d = await request.json(); } catch { return json({ ok: false, error: "Bad request" }, 400); }
  if (d.company_website) return json({ ok: true });               // honeypot
  if (!d.email) return json({ ok: false, error: "Email is required." }, 400);
  const show = SHOWS[d.show] || null;
  const email = String(d.email).toLowerCase().trim();
  const repKey = String(d.rep || "").toLowerCase().replace(/[^a-z]/g, "");
  const rep = REPS[repKey] ? { key: repKey, ...REPS[repKey] } : null;
  const code = show ? (rep && show.repCodes?.[rep.key]) || show.code : null;
  const icp = show ? show.icp : (d.role || null);

  // 1) Save the lead to the portal DB (best-effort) — source=events, campaign=<show>, ICP.
  if (env.PORTAL_SUPABASE_SERVICE_KEY) {
    try {
      const base = env.PORTAL_SUPABASE_URL || "https://vaqcgzjgcdbqzhtxclyx.supabase.co";
      const h = { apikey: env.PORTAL_SUPABASE_SERVICE_KEY, Authorization: `Bearer ${env.PORTAL_SUPABASE_SERVICE_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" };
      // Dedupe per show, not globally — a visitor who filled a website form before should still be captured as a booth lead.
      const campaign = d.show || "event";
      const ex = await fetch(`${base}/rest/v1/quote_requests?email=eq.${encodeURIComponent(email)}&source=eq.events&utm->>utm_campaign=eq.${encodeURIComponent(campaign)}&select=id&limit=1`, { headers: h }).then((r) => r.json()).catch(() => []);
      if (!Array.isArray(ex) || !ex.length) {
        await fetch(`${base}/rest/v1/quote_requests`, { method: "POST", headers: h, body: JSON.stringify({
          email, name: d.name || null, company: d.org || d.company || null, phone: d.phone || null, role: icp,
          source: "events", status: "new", message: `${show?.generic ? "Business card" : "Trade show: " + (show ? show.name : d.show || "event")}${rep ? ` (met ${rep.name}, code ${code})` : ""}`,
          utm: { utm_source: "tradeshow", utm_medium: "events", utm_campaign: d.show || "event", ...(rep ? { utm_content: `rep-${rep.key}`, rep: rep.key, rep_code: code } : {}) },
        }) });
      }
    } catch { /* best-effort */ }
  }

  // 2) HubSpot upsert (best-effort).
  if (env.HUBSPOT_PRIVATE_TOKEN) {
    try {
      const props = { email, firstname: d.name || "", company: d.org || d.company || "", phone: d.phone || "", message: show?.generic ? `Scanned ${rep ? rep.name + "'s " : "a "}business card` : `Met ${rep ? rep.name + " " : ""}at ${show ? show.name : "a trade show"}`, lifecyclestage: "lead", hs_lead_status: "NEW" };
      if (icp) props.industry = icp;
      const h = { Authorization: `Bearer ${env.HUBSPOT_PRIVATE_TOKEN}`, "Content-Type": "application/json" };
      const r = await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${encodeURIComponent(email)}?idProperty=email`, { method: "PATCH", headers: h, body: JSON.stringify({ properties: props }) });
      if (r.status === 404) await fetch("https://api.hubapi.com/crm/v3/objects/contacts", { method: "POST", headers: h, body: JSON.stringify({ properties: props }) });
    } catch { /* best-effort */ }
  }

  // 3) Email the coupon (best-effort).
  let emailed = "not-configured";
  if (env.RESEND_API_KEY && env.RESEND_FROM && code) {
    try {
      const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: env.RESEND_FROM, to: email, ...(rep ? { reply_to: rep.email } : {}), subject: show?.generic ? `Your 10% off code: ${code}` : `Your 10% show discount — code ${code}`, html: couponHtml(d.name, show, code, rep) }) });
      emailed = r.ok ? "sent" : "err";
    } catch { emailed = "throw"; }
  }

  return json({ ok: true, code, show: show?.name || null, emailed });
}

function esc(s = "") { return String(s).replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c])); }
function couponHtml(name, show, code, rep) {
  return `<!doctype html><html><body style="margin:0;background:#f5faf8;font-family:Arial,Helvetica,sans-serif;color:#123A44;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px;"><tr><td align="center">
  <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e4ecea;">
    <tr><td style="background:#005770;padding:16px 28px;"><span style="color:#fff;font-size:19px;font-weight:bold;">Easy <span style="color:#7ad3ab;">Rx</span> Cycle</span></td></tr>
    <tr><td style="padding:28px;">
      <h1 style="margin:0 0 8px;font-size:22px;">Thanks for stopping by${name ? ", " + esc(name) : ""}.</h1>
      <p style="margin:0 0 18px;color:#55646B;font-size:15px;line-height:1.55;">Great to meet you${show && !show.generic ? " at " + esc(show.name) : ""}. Here's your <b>10% off your first order</b> — good for 30 days.</p>
      <div style="text-align:center;margin:0 0 22px;">
        <div style="display:inline-block;border:2px dashed #33C089;border-radius:12px;padding:14px 26px;">
          <div style="font-size:12px;letter-spacing:.5px;text-transform:uppercase;color:#177f86;margin-bottom:4px;">Your code</div>
          <div style="font-size:26px;font-weight:bold;letter-spacing:1px;color:#123A44;">${esc(code)}</div>
        </div>
      </div>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 4px;"><tr><td style="background:#33C089;border-radius:9px;">
        <a href="https://easyrxcycle.com/shop?utm_source=tradeshow&utm_medium=events&utm_campaign=${encodeURIComponent(show ? show.name : "event")}" style="display:inline-block;padding:13px 26px;color:#04321f;font-weight:bold;text-decoration:none;font-size:15px;">Shop mail-back kits &rarr;</a>
      </td></tr></table>
      <p style="margin:18px 0 0;color:#8aa0a8;font-size:13px;">Apply the code at checkout. One-time use, first order, expires in 30 days. Questions? Just reply — I read every one. — ${rep ? esc(rep.first) : "William"}</p>
    </td></tr>
    <tr><td style="background:#0c2f38;padding:16px 28px;color:#9fb4b9;font-size:12px;">Easy Rx Cycle &middot; DEA-registered destruction &middot; Certificate of Destruction on every order</td></tr>
  </table></td></tr></table></body></html>`;
}
