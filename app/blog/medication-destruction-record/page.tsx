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

const PATH = "/blog/medication-destruction-record";
const TITLE = "Medication Destruction Record Template (Free PDF) for Clinics and Long-Term Care";
const DESC = "A free medication destruction record template for clinics, long-term care, hospice and group homes: what to record, witness signatures, controlled substances, and shipping medications for destruction. Download the PDF.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "What is a medication destruction record?",
  "a": "A written log of medications removed from use and sent for destruction: what, how much, why, who handled it, a witness, and where it went."
 },
 {
  "q": "Who should sign a medication destruction record?",
  "a": "Two staff members: the person who removes and packs the medication, and a witness."
 },
 {
  "q": "Can facilities throw expired medications in the trash?",
  "a": "Facilities shouldn't put medications in the trash or down the drain. Ship them in a pharmaceutical waste kit for incineration."
 },
 {
  "q": "How are controlled substances handled?",
  "a": "Separately, with their DEA records. Ship them in a controlled substance kit. Easy Rx Cycle handles the DEA paperwork."
 },
 {
  "q": "Do I get proof of destruction?",
  "a": "Yes. Every order comes with a Certificate of Destruction to file with your record."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#download">Download the free record</a></li>
<li><a href="#who">Who needs one</a></li>
<li><a href="#record">What to record</a></li>
<li><a href="#controlled">Controlled substances</a></li>
<li><a href="#ship">Getting the medications out</a></li></ol></div>
<h2 id="download">Download the free record</h2>
<div class="kitcta kitcta-top" style="margin:22px 0"><div class="kitcta-txt"><span class="kitcta-eye">Free download</span><b>Medication Destruction Record Template</b><p>Landscape, with columns for medication, quantity, reason, two signatures, container number and tracking. Instructions on page 1.</p></div><div class="kitcta-act"><span class="kitcta-price">Free PDF</span><a class="btn btn-primary" href="/downloads/medication-destruction-record-template.pdf" data-cta="template_download" target="_blank" rel="noopener">Download the PDF <span class="ar">→</span></a></div></div>
<h2 id="who">Who needs one</h2>
<ul>
<li><strong>Nursing homes, assisted living and hospice,</strong> where medications are left after a resident is discharged or dies, or an order is discontinued.</li>
<li><strong>Group homes and residential programs</strong> that store residents&rsquo; medications.</li>
<li><strong>Clinics and physician offices</strong> clearing expired samples and stock.</li>
<li><strong>Schools and workplaces</strong> with health offices that hold medications.</li>
</ul>
<p>State health departments and licensing rules often require a written record for facilities that hold residents&rsquo; medications. Even where nobody requires it, it protects you when a count is questioned.</p>
<h2 id="record">What to record</h2>
<ul>
<li>Date removed, medication name and strength, and quantity.</li>
<li>The prescription number and patient or resident, when the medication was dispensed to someone.</li>
<li>The reason: expired, discontinued, damaged, refused, or the patient left or died.</li>
<li>Two signatures: the person who packed it and a witness.</li>
<li>Where it went: the destruction container or kit number, ship date and tracking number.</li>
</ul>
<p>When the Certificate of Destruction arrives, file it with the record. That closes the loop from shelf to destruction.</p>
<h2 id="controlled">Controlled substances</h2>
<p>Controlled substances need their DEA records too. Keep them locked and on your <a href="/blog/controlled-substance-log-template/">controlled substance log</a> until they ship. Send them in a <a href="/shop/controlled-substance-mail-back-kit/">controlled substance kit</a> (from ${CTL_FROM}), not with other medications. <strong>We handle all of the DEA paperwork</strong> for them.</p>
${BUY_PHARMA}
<h2 id="ship">Getting the medications out</h2>
<p>Medications shouldn&rsquo;t go in the trash or down the drain at a facility. Collect non-controlled medications in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a> (from ${PHARMA_FROM}), log each one as it goes in, and ship the kit back with the prepaid label when it&rsquo;s full. We send them for incineration and email a Certificate of Destruction.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Medication Destruction Record" }]} />
              <span className="eyebrow">Free Template</span>
              <h1 className="ph1">Medication Destruction Record Template (Free PDF)</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>5 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "A medication destruction record shows what left your stock, why, who handled it and where it went. Surveyors and inspectors ask for it, and it&rsquo;s the first place a missing medication shows up. Here&rsquo;s a free template and how to use it." }} />

              <KitCTA cat="pharma" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="pharma" place="end" />
                <div className="postcta">
                  <h3>Ship it out and close the record.</h3>
                  <p>{`Pharmaceutical waste kits from ${PHARMA_FROM}, controlled substance kits from ${CTL_FROM}. Certificate of Destruction on every order.`}</p>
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

                <RelatedPosts slug="medication-destruction-record" />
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
