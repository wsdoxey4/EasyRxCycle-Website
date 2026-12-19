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

const PATH = "/blog/expired-controlled-substances-disposal";
const TITLE = "Expired Controlled Substances: How to Store, Track and Dispose of Them (DEA Rules)";
const DESC = "What to do with expired controlled substances in a clinic, vet hospital, surgery center or EMS agency: how to quarantine and log them, why they still count in inventory, the DEA rules for disposal, and how to send them for destruction.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "What do you do with expired controlled substances?",
  "a": "Quarantine them in the locked safe, keep them on your log and inventory, and send them to a DEA-registered reverse distributor or destruction service while your registration is active. With our mail-back kit, we handle all of the DEA paperwork."
 },
 {
  "q": "Do expired controlled substances count in the biennial inventory?",
  "a": "Yes. They&rsquo;re still controlled substances on hand and must be counted, marked as expired, until they&rsquo;re destroyed."
 },
 {
  "q": "Can expired controlled substances go in a pharmaceutical waste bin?",
  "a": "No. Controlled substances need DEA-compliant destruction with records. Pharmaceutical waste kits are for non-controlled drugs."
 },
 {
  "q": "Is expired stock the same as wastage?",
  "a": "No. Wastage is the unused part of a dose drawn up for a patient, witnessed and logged at the point of care. Expired bottles are inventory and go for destruction."
 },
 {
  "q": "How long do I keep records of destroyed controlled substances?",
  "a": "At least two years under federal rules. Some states require longer."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#still">Expired drugs are still inventory</a></li>
<li><a href="#quarantine">Quarantine and label them</a></li>
<li><a href="#log">Keep them on the log</a></li>
<li><a href="#dispose">How to dispose of expired controlled substances</a></li>
<li><a href="#never">What not to do</a></li>
<li><a href="#cadence">How often to clean out</a></li></ol></div>
<h2 id="still">Expired drugs are still inventory</h2>
<p>An expired bottle of hydrocodone, a box of midazolam vials past date, or a half bottle of euthanasia solution is still a controlled substance under your DEA registration. It has to be stored securely, counted, included in your biennial inventory, and accounted for when it leaves. Expired stock is one of the most common places counts drift, and one of the first places a DEA investigator looks.</p>

<h2 id="quarantine">Quarantine and label them</h2>
<ul>
<li>Pull expired stock from active inventory as soon as it expires, so it can&rsquo;t be dispensed or administered by mistake.</li>
<li>Keep it in the same locked safe or cabinet, in a clearly separated bin or shelf labeled <em>Expired: do not use</em>.</li>
<li>Do the same for damaged, recalled, compounded-in-error and patient-returned stock you&rsquo;re holding for destruction.</li>
</ul>

<h2 id="log">Keep them on the log</h2>
<ul>
<li>Expired stock stays on the dispensing or perpetual log with its balance until it physically leaves for destruction.</li>
<li>Note the move to quarantine on the log, with the date and initials.</li>
<li>Include it in your <a href="/blog/dea-biennial-inventory-form/">biennial inventory</a>, marked as expired.</li>
<li>When it ships, record the drug, strength, quantity and date. Keep the destruction records for at least two years. Our free <a href="/blog/controlled-substance-log-template/">controlled substance log</a> has a column for it.</li>
</ul>

${BUY_CTL}
<h2 id="dispose">How to dispose of expired controlled substances</h2>
<p>Expired controlled substances go to a DEA-registered reverse distributor or destruction service while your registration is active. That&rsquo;s it. They don&rsquo;t go in a drug deactivation pouch, a pharmaceutical waste bin, a take-back kiosk, the sharps container or the drain.</p>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack the drugs, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, the drugs are destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction for your records.</p>
<p>Kits are sized by how much you have, from a few vials to a full safe. See <a href="/blog/reverse-distributor-vs-mail-back/">reverse distributor pickup vs. mail-back</a> to compare options.</p>

<h2 id="never">What not to do</h2>
<ul>
<li>Don&rsquo;t flush, pour out or trash expired stock, and don&rsquo;t mix it into pharmaceutical or sharps waste.</li>
<li>Don&rsquo;t return it to a wholesaler or another practice without the proper transfer records.</li>
<li>Don&rsquo;t take it off the log before it ships.</li>
<li>Don&rsquo;t confuse expired inventory with <a href="/blog/controlled-substance-wastage-requirements/">wastage</a>. The unused remainder of a dose drawn up for a patient is wasted and witnessed at the point of care; expired bottles are inventory and go for destruction.</li>
</ul>

<h2 id="cadence">How often to clean out</h2>
<p>Most practices check dates monthly and send expired stock out once or twice a year, before the biennial inventory, or before any change: a new registrant, a move, a sale or a closing. The fewer expired bottles sitting in the safe, the fewer chances for a count error. Practices with steady expirations can put a kit on auto-ship and save 20%.</p>
<p>Changing hands? See <a href="/blog/closing-a-practice-controlled-substances/">closing a practice</a> and <a href="/blog/dea-registration-changes/">DEA registration changes</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Expired Controlled Substances" }]} />
              <span className="eyebrow">DEA Compliance · Controlled Substances</span>
              <h1 className="ph1">Expired Controlled Substances: How to Store, Track and Dispose of Them</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>7 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Expired narcotics are the most common reason practices call us. They can&rsquo;t be used, but they can&rsquo;t be thrown away either, and until they&rsquo;re destroyed they&rsquo;re still your inventory and still your responsibility. Here&rsquo;s how to handle them from the day they expire to the day you get proof they&rsquo;re gone." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Clear the expired stock out of your safe.</h3>
                  <p>{`Send expired controlled substances to us. We handle all of the DEA paperwork and send a Certificate of Destruction for your records.`}</p>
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

                <RelatedPosts slug="expired-controlled-substances-disposal" />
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
