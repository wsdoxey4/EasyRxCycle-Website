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

const PATH = "/blog/dea-inspection-checklist";
const TITLE = "DEA Inspection Checklist for Practices and Clinics (2026)";
const DESC = "A DEA inspection and audit checklist for medical, veterinary, dental and surgery practices: registration, biennial inventory, receiving and dispensing records, storage, theft and loss reports, and expired controlled substances.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "What does DEA check during an inspection?",
  "a": "Your registration, biennial inventory, receiving and dispensing records, disposal records, storage security, and theft and loss reports. The core test is whether your records reconcile with what's in the safe."
 },
 {
  "q": "How often is a DEA biennial inventory required?",
  "a": "At least every two years. Schedule II drugs are counted exactly; Schedules III to V may be estimated for opened containers unless a container holds more than 1,000 units."
 },
 {
  "q": "How long do I keep DEA records?",
  "a": "At least two years. Some states require longer."
 },
 {
  "q": "What should I do with expired controlled substances before an inspection?",
  "a": "Keep them locked and recorded until they're destroyed, and destroy them through a DEA-registered reverse distributor. With Easy Rx Cycle you ship a mail-back kit and we do the DEA paperwork."
 },
 {
  "q": "Is a missing disposal record a problem?",
  "a": "Yes. Every controlled substance that leaves your inventory by destruction needs a record. A Certificate of Destruction from your reverse distributor is part of that file."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#registration">Registration</a></li>
<li><a href="#inventory">Inventory</a></li>
<li><a href="#records">Receiving, dispensing and disposal records</a></li>
<li><a href="#storage">Storage and security</a></li>
<li><a href="#loss">Theft and loss</a></li>
<li><a href="#expired">Expired controlled substances</a></li>
<li><a href="#day">On inspection day</a></li></ol></div>
<h2 id="registration">Registration</h2>
<ul>
<li>Your DEA registration is current, and the address and schedules on it match where and what you actually stock.</li>
<li>The state controlled substance registration (if your state has one) is current too.</li>
<li>Anyone ordering Schedule II drugs on the registrant&rsquo;s behalf has a power of attorney on file.</li>
</ul>
<h2 id="inventory">Inventory</h2>
<ul>
<li>A <strong>biennial inventory</strong> taken within the last two years, dated, and marked as taken at the opening or close of business.</li>
<li>Schedule II drugs counted exactly. Schedules III to V may be estimated for opened containers, unless a container holds more than 1,000 units.</li>
<li>An initial inventory if you registered recently, and an inventory for any drug newly added to a schedule.</li>
</ul>
<p>Our <a href="/blog/controlled-substance-inventory-and-recordkeeping/">inventory and recordkeeping guide</a> covers the details.</p>
<h2 id="records">Receiving, dispensing and disposal records</h2>
<ul>
<li><strong>Receiving:</strong> Schedule II on DEA Form 222 copies or CSOS records, Schedules III to V on invoices with the date received.</li>
<li><strong>Administering and dispensing:</strong> logs that show the drug, amount, date, patient and who gave it.</li>
<li><strong>Disposal:</strong> a record for every controlled substance that left by destruction, such as the reverse distributor&rsquo;s documentation and a Certificate of Destruction.</li>
<li>Schedule II records kept separately from all other records. Schedules III to V either separate or readily retrievable.</li>
<li>Everything kept at least two years and producible on request.</li>
</ul>
<p>The test an investigator runs is simple: starting inventory, plus what you received, minus what you used and disposed of, should equal what&rsquo;s in the safe. Run it yourself on a few high-risk drugs before anyone else does.</p>
<h2 id="storage">Storage and security</h2>
<ul>
<li>Controlled substances in a securely locked, substantially constructed cabinet or safe.</li>
<li>Access limited to the people who need it, and keys or codes controlled.</li>
<li>Expired stock kept locked with everything else until it&rsquo;s shipped out. Expired doesn&rsquo;t mean exempt.</li>
</ul>
<h2 id="loss">Theft and loss</h2>
<ul>
<li>Theft or significant loss reported to your DEA field office in writing within one business day of discovery.</li>
<li>A completed <a href="/blog/dea-form-106/">DEA Form 106</a> on file for each one.</li>
<li>Breakage and spills recorded with a witness.</li>
</ul>
<h2 id="expired">Expired controlled substances</h2>
<p>Expired vials and partial bottles are the easiest finding to prevent. They count against your inventory until they&rsquo;re destroyed, they invite questions, and they&rsquo;re often why a count doesn&rsquo;t reconcile.</p>
<p>Clear them before an inspection, not after. Pack a <a href="/shop/controlled-substance-mail-back-kit/">controlled substance mail-back kit</a> and ship it back with the prepaid label. <strong>We handle all of the DEA paperwork</strong> and send a Certificate of Destruction for your disposal records. Kits start at ${CTL_FROM}.</p>
${BUY_CTL}
<h2 id="day">On inspection day</h2>
<ul>
<li>Ask for the investigators&rsquo; credentials and the notice of inspection, and have the registrant or a designated person present.</li>
<li>Keep your records in one place so you can produce them quickly: inventories, receiving records, logs, disposal records and Form 106 reports.</li>
<li>Answer what&rsquo;s asked, and write down what was reviewed and any follow-up requested.</li>
</ul>
<p>This checklist is general information, not legal advice. State rules add their own requirements, so check yours.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "DEA Inspection Checklist" }]} />
              <span className="eyebrow">DEA Compliance</span>
              <h1 className="ph1">DEA Inspection Checklist for Practices and Clinics</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>7 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "A DEA inspection checks whether your records match your safe. Most findings at small practices aren&rsquo;t diversion. They&rsquo;re paperwork gaps: a missing biennial inventory, records that don&rsquo;t reconcile, and expired drugs nobody has dealt with. Use this checklist to find them first." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Expired stock in the safe?</h3>
                  <p>{`Clear it before an inspection. Controlled substance mail-back from ${CTL_FROM}. We do all of the DEA paperwork.`}</p>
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

                <RelatedPosts slug="dea-inspection-checklist" />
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
