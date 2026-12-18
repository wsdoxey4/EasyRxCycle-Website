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

const PATH = "/blog/controlled-substance-log-template";
const TITLE = "Controlled Substance Log Template (Free Printable PDF)";
const DESC = "A free printable controlled substance log template for clinics, veterinary hospitals, surgery centers and EMS: what to record, how to keep a running balance, and how to reconcile counts. Download the PDF.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Does DEA require a specific controlled substance log form?",
  "a": "No. DEA requires complete, accurate records kept for at least two years, but doesn't mandate one log format. A perpetual log with a running balance per drug is the most common way to meet it."
 },
 {
  "q": "How long do I keep controlled substance logs?",
  "a": "At least two years under DEA rules. Some states require longer."
 },
 {
  "q": "Do Schedule II drugs need a separate log?",
  "a": "Yes. Keep Schedule II records separate from Schedules III to V."
 },
 {
  "q": "What do I do with expired drugs on my log?",
  "a": "Keep them locked and on the log until they ship for destruction. Record them as sent for destruction the day the kit ships and file the Certificate of Destruction. With Easy Rx Cycle, we handle the DEA paperwork."
 },
 {
  "q": "Is this template free?",
  "a": "Yes. Download and print as many copies as you need."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#download">Download the free log</a></li>
<li><a href="#what">What a controlled substance log is</a></li>
<li><a href="#record">What to record</a></li>
<li><a href="#vet">Veterinary, EMS and surgery center logs</a></li>
<li><a href="#count">Counting and reconciling</a></li>
<li><a href="#expired">Expired stock on the log</a></li></ol></div>
<h2 id="download">Download the free log</h2>
<div class="kitcta kitcta-top" style="margin:22px 0"><div class="kitcta-txt"><span class="kitcta-eye">Free download</span><b>Controlled Substance Log Template</b><p>Landscape, one sheet per drug, with columns for received, administered, wasted and destroyed, a running balance, initials and witness. Instructions on page 1.</p></div><div class="kitcta-act"><span class="kitcta-price">Free PDF</span><a class="btn btn-primary" href="/downloads/controlled-substance-log-template.pdf" data-cta="template_download" target="_blank" rel="noopener">Download the PDF <span class="ar">→</span></a></div></div>
<h2 id="what">What a controlled substance log is</h2>
<p>DEA requires registrants to keep complete and accurate records of the controlled substances they handle, and to keep them for at least two years. DEA doesn&rsquo;t require one specific log format. Most practices use a <strong>perpetual log</strong>: one sheet (or one page in a log book) per drug, strength and form, with every movement recorded and a running balance.</p>
<p>The log works together with your other records: receiving records (DEA Form 222 or CSOS for Schedule II, invoices for III to V), your <a href="/blog/dea-biennial-inventory-form/">biennial inventory</a>, theft and loss reports, and disposal records.</p>
<h2 id="record">What to record</h2>
<ul>
<li><strong>The product:</strong> drug name, strength, dosage form, container size and NDC, and the schedule.</li>
<li><strong>Every movement:</strong> date, what happened (received, administered or dispensed, wasted, broken, sent for destruction), quantity in or out, and the new balance.</li>
<li><strong>Who:</strong> the patient or client for each dose, the supplier and invoice for each receipt, and the initials of the person recording it.</li>
<li><strong>A witness</strong> for waste, breakage and spills.</li>
</ul>
<p>Keep Schedule II sheets separate from Schedules III to V. Never erase: cross out an error with one line, initial it and write the correction.</p>
<h2 id="vet">Veterinary, EMS and surgery center logs</h2>
<p><strong>Veterinary hospitals</strong> usually log euthanasia solution, ketamine, opioids, benzodiazepines and other controlled drugs by bottle, recording the patient and owner for each dose. Many state veterinary boards set their own log requirements on top of DEA&rsquo;s, so check yours.</p>
<p><strong>EMS agencies</strong> track controlled drugs by unit and by box, with a chain-of-custody record each time a drug box changes hands. <strong>Surgery centers and endoscopy centers</strong> track by case, with waste documented and witnessed at the end of each case.</p>
<p>The format can differ. The rule doesn&rsquo;t: every unit in, every unit out, and a balance that matches what&rsquo;s on the shelf.</p>
${BUY_CTL}
<h2 id="count">Counting and reconciling</h2>
<ul>
<li>Count regularly. Many practices count Schedule II drugs weekly, and some every shift.</li>
<li>When a count is off, stop and investigate right away: check for unrecorded doses, math errors and doses recorded on the wrong sheet.</li>
<li>Report theft or significant loss to DEA within one business day of discovery, then file <a href="/blog/dea-form-106/">DEA Form 106</a>.</li>
</ul>
<h2 id="expired">Expired stock on the log</h2>
<p>Expired vials stay on the log, and in the safe, until they leave your hands. That&rsquo;s why old stock makes counts harder: every expired bottle is another line to reconcile and another thing an inspector can question.</p>
<p>Ship it out and close the line. Record the quantity as &ldquo;sent for destruction&rdquo; the day the kit ships, then file the Certificate of Destruction we send you. <strong>We handle all of the DEA paperwork</strong> for the destruction. Kits start at ${CTL_FROM}.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Controlled Substance Log Template" }]} />
              <span className="eyebrow">Free Template</span>
              <h1 className="ph1">Controlled Substance Log Template (Free Printable PDF)</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "A controlled substance log is the running record of every unit you receive, administer, waste and send for destruction, with a balance that should always match the safe. Here&rsquo;s a free printable log, how to fill it in, and the mistakes that make counts fail to reconcile." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Clear the expired lines off your log.</h3>
                  <p>{`Controlled substance mail-back from ${CTL_FROM}. We do all of the DEA paperwork. Certificate of Destruction on every order.`}</p>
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

                <RelatedPosts slug="controlled-substance-log-template" />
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
