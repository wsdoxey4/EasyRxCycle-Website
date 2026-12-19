import type { Metadata } from "next";
import Header from "@/components/Header";
import KitCTA from "@/components/KitCTA";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedPosts from "@/components/RelatedPosts";
import { SITE, abs } from "@/lib/site";
import { fromPrice, money, BY_SKU } from "@/lib/shop";

// Every price on this page is read from the shop catalog (lib/shop.ts) so it can never drift.
const CTL_FROM = money(fromPrice("controlled"));
const PHARMA_FROM = money(fromPrice("pharma"));
const SHARPS_FROM = money(fromPrice("sharps"));
const BIO_FROM = money(fromPrice("biohazard"));

// In-article buy box: one-click add-to-cart links (shop ?cart=SKU:qty), prices read from the catalog.
const P = (sku: string) => money(BY_SKU[sku].cents);
const buy = (kit: string, eye: string, name: string, line: string, opts: [string, string][], href: string) =>
  `<div class="kitcta kitcta-top" style="margin:26px 0"><div class="kitcta-txt"><span class="kitcta-eye">${eye}</span><b>${name}</b><p>${line}</p></div>` +
  `<div class="kitcta-act" style="display:flex;flex-direction:column;gap:8px;align-items:stretch">` +
  opts.map(([sku, label]) => `<a class="btn btn-primary" href="/shop/?cart=${sku}:1" data-cta="inline_add_to_cart" data-kit="${kit}">${label} &middot; ${P(sku)}</a>`).join("") +
  `<a href="${href}" data-cta="inline_see_sizes" data-kit="${kit}" style="text-align:center;font-size:14px">See all sizes &rarr;</a></div></div>`;
const BUY_CTL = buy("controlled", "Ready to clear it out?", "Controlled Substance Mail-Back Kit", "Schedules I&ndash;V. Pack it, ship it back prepaid. We do all of the DEA paperwork and send a Certificate of Destruction.", [["ERX-CTL-C05-EA", "Add 5-item kit"], ["ERX-CTL-C10-EA", "Add 20-item kit"]], "/shop/controlled-substance-mail-back-kit/");
const BUY_PHARMA = buy("pharma", "Ready to ship it out?", "Pharmaceutical Waste Mail-Back Kit", "Expired and unused non-controlled medications. Prepaid both ways, incinerated, Certificate of Destruction.", [["ERX-PHW-02G-EA", "Add 2-gallon kit"], ["ERX-PHW-08G-EA", "Add 8-gallon kit"]], "/shop/pharmaceutical-waste-mail-back-kit/");
const BUY_SHARPS = buy("sharps", "Get a sharps container that mails back", "Sharps Mail-Back Kit", "FDA-cleared container with a prepaid return label. Fill it, seal it, ship it. Certificate of Destruction.", [["ERX-SHP-01QT-EA", "Add 1-quart kit"], ["ERX-SHP-02G-EA", "Add 2-gallon kit"]], "/shop/sharps-mail-back-kit/");

const PATH = "/blog/ketamine-disposal";
const TITLE = "Ketamine Disposal: Expired Vials, Wastage and Clinic Closings (DEA Rules)";
const DESC = "How ketamine clinics, IV therapy practices, surgery centers and vet hospitals dispose of expired or unused ketamine: Schedule III rules, wastage vs. inventory, esketamine, what to do at a closing, and how to send ketamine for destruction.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Is ketamine a controlled substance?",
  "a": "Yes. Ketamine is Schedule III, and esketamine (Spravato) is Schedule III too."
 },
 {
  "q": "How do I dispose of expired ketamine vials?",
  "a": "Keep them locked and on the log, then send them to a DEA-registered reverse distributor or destruction service. With our mail-back kit, we handle all of the DEA paperwork and send a Certificate of Destruction."
 },
 {
  "q": "Is leftover ketamine in a syringe inventory?",
  "a": "No. The unused remainder of a patient dose is wastage, witnessed and logged at the point of care. Expired and unused vials are inventory and go for destruction."
 },
 {
  "q": "What happens to the ketamine when a clinic closes?",
  "a": "Take a closing inventory, transfer what goes to a buyer with the proper DEA records, and send the rest for destruction while your registration is still active."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#rules">Ketamine and DEA rules</a></li>
<li><a href="#waste">Wastage vs. inventory</a></li>
<li><a href="#dispose">How to dispose of expired ketamine</a></li>
<li><a href="#esketamine">Esketamine (Spravato)</a></li>
<li><a href="#closing">Closing or selling a ketamine clinic</a></li></ol></div>
<h2 id="rules">Ketamine and DEA rules</h2>
<p>Ketamine is a Schedule III controlled substance. A practice that stocks it needs a DEA registration for each location, a dispensing log, secure storage and a biennial inventory, and has to dispose of it through a DEA-compliant method. Many states add their own rules for ketamine and IV clinics, including medical director and storage requirements.</p>

<h2 id="waste">Wastage vs. inventory</h2>
<ul>
<li><strong>Wastage:</strong> the unused remainder of a dose drawn up or infused for a patient. It&rsquo;s wasted at the point of care, witnessed and recorded on the log, following your policy and state rules. See <a href="/blog/controlled-substance-wastage-requirements/">controlled substance wastage requirements</a>.</li>
<li><strong>Inventory:</strong> sealed vials, expired vials, opened multi-dose vials past their beyond-use date and anything you no longer want. Inventory goes for destruction through a DEA-registered service.</li>
</ul>

${BUY_CTL}
<h2 id="dispose">How to dispose of expired ketamine</h2>
<p>Pull expired vials from active stock, keep them in the safe and on the log, and send them out while your registration is active.</p>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack the drugs, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, the drugs are destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction for your records.</p>
<p>No minimum and no pickup to schedule. See <a href="/blog/expired-controlled-substances-disposal/">expired controlled substances</a> for how to track expired stock.</p>

<h2 id="esketamine">Esketamine (Spravato)</h2>
<p>Esketamine is also Schedule III. Certified treatment centers that stock Spravato devices handle expired or unused devices as controlled substance inventory and send them for DEA-compliant destruction, in addition to following the REMS program requirements.</p>

<h2 id="closing">Closing or selling a ketamine clinic</h2>
<ul>
<li>Take a full closing inventory of all controlled substances.</li>
<li>Transfer anything going to a buyer with the proper DEA records, after the buyer has their own registration for the location.</li>
<li>Send everything else for destruction while your registration is still active.</li>
<li>Surrender or let the registration end, and keep every record.</li>
</ul>
<p>Full checklist: <a href="/blog/closing-a-practice-controlled-substances/">closing a practice with controlled substances</a>. More on IV and ketamine practices: <a href="/blog/how-to-dispose-of-controlled-drugs-for-iv-hydration-and-ketamine-clinics/">controlled drug disposal for IV hydration and ketamine clinics</a>.</p>
`;

export default function Page() {
  void CTL_FROM; void PHARMA_FROM; void SHARPS_FROM; void BIO_FROM; void BUY_CTL; void BUY_PHARMA; void BUY_SHARPS;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main">
        <section className="sec" style={{ paddingTop: "clamp(30px,4vw,52px)", paddingBottom: "0" }}>
          <div className="blogwrap">
            <article className="article">
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Ketamine Disposal" }]} />
              <span className="eyebrow">Controlled Substances · Ketamine</span>
              <h1 className="ph1">Ketamine Disposal: Expired Vials, Wastage and Clinic Closings</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Ketamine is Schedule III, and ketamine clinics, IV therapy practices, surgery centers and vet hospitals all end up with vials to get rid of: expired stock, partial vials and, when a clinic closes, everything in the safe. Here&rsquo;s what DEA expects and how to dispose of ketamine properly." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Get expired ketamine out of the safe.</h3>
                  <p>{`Send it to us in a Controlled Substance Mail-Back Kit. We handle all of the DEA paperwork and send a Certificate of Destruction.`}</p>
                  <div className="b">
                    <a className="btn btn-primary" href="/get-a-quote/">Get a same-day quote <span className="ar">→</span></a>
                    <a className="btn btn-outline-w" href="/shop/">Shop all kits</a>
                  </div>
                </div>

                <div className="postfaq">
                  <h2>Frequently asked questions</h2>
                  <div className="faq" style={{ marginTop: "18px" }}>
                    {faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
                  </div>
                </div>

                <p style={{ fontSize: "14px", color: "var(--slate)" }}>This guide is general information, not legal advice. DEA, OSHA and state rules change; check the current rules for your situation.</p>

                <RelatedPosts slug="ketamine-disposal" />
              </div>
            </article>
          </div>
        </section>
        <div style={{ height: "clamp(56px,8vw,96px)" }} />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
