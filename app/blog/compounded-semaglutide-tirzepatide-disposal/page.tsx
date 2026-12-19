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
const CHEMO_FROM = money(fromPrice("chemo"));
const HAZ_FROM = money(fromPrice("hazardous"));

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
const BUY_CHEMO = buy("chemo", "Get trace chemo containers that mail back", "Trace Chemo Mail-Back Kit", "Yellow trace chemotherapy container with prepaid return. Incinerated, with a Certificate of Destruction.", [["ERX-CHM-02G-EA", "Add 2-gallon kit"], ["ERX-CHM-08G-EA", "Add 8-gallon kit"]], "/shop/trace-chemo-mail-back-kit/");

const PATH = "/blog/compounded-semaglutide-tirzepatide-disposal";
const TITLE = "Leftover Compounded Semaglutide and Tirzepatide: How to Dispose of API and Finished Product";
const DESC = "With semaglutide and tirzepatide off FDA&rsquo;s shortage list, many compounders are holding API, vials and finished product. How to dispose of it properly, how to document it, and what to do with the syringes.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How do I dispose of leftover compounded semaglutide?",
  "a": "Semaglutide isn&rsquo;t controlled or RCRA-listed, so API and finished vials typically go in a pharmaceutical waste kit for incineration. Keep the Certificate of Destruction with your records."
 },
 {
  "q": "Is tirzepatide API hazardous waste?",
  "a": "Tirzepatide isn&rsquo;t RCRA-listed, so it&rsquo;s typically non-hazardous pharmaceutical waste. Check the safety data sheet for other ingredients."
 },
 {
  "q": "Can compounded GLP-1 vials go in the trash?",
  "a": "Not from a business. Pharmaceutical waste should be incinerated, and many states require it. Used syringes go in a sharps container."
 },
 {
  "q": "Do I need proof the product was destroyed?",
  "a": "Keeping a Certificate of Destruction that lists product, lot and quantity is the simplest way to show where it went."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#what">What happened</a></li>
<li><a href="#classify">How GLP-1 waste is classified</a></li>
<li><a href="#dispose">How to dispose of API and finished product</a></li>
<li><a href="#clinics">For clinics holding compounded vials</a></li>
<li><a href="#records">Document it</a></li></ol></div>
<h2 id="what">What happened</h2>
<p>Compounders were allowed to make copies of semaglutide and tirzepatide while the drugs were on FDA&rsquo;s shortage list. FDA removed tirzepatide from the list in late 2024 and semaglutide in February 2025, and the transition periods for 503A pharmacies and 503B outsourcing facilities ended in 2025. FDA has also warned about salt forms of these drugs that are not the same active ingredient as the approved products. What a pharmacy may still compound is a question for your counsel and your state board; this page covers what to do with product you won&rsquo;t use.</p>

<h2 id="classify">How GLP-1 waste is classified</h2>
<ul>
<li>Semaglutide and tirzepatide are <strong>not controlled substances</strong>.</li>
<li>They are <strong>not RCRA P- or U-listed</strong>, so API and finished product are typically non-hazardous pharmaceutical waste. Some formulations contain other ingredients; check the safety data sheet.</li>
<li>Used syringes and needles are <strong>sharps</strong>.</li>
<li>Non-hazardous doesn&rsquo;t mean trash. Pharmaceutical waste from a business should be incinerated, and many states require it.</li>
</ul>

${BUY_PHARMA}
<h2 id="dispose">How to dispose of API and finished product</h2>
<p>Pack API containers and finished vials in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">Pharmaceutical Waste Mail-Back Kit</a> (from ${PHARMA_FROM}) with labels and lot numbers visible. Ship it back prepaid; it&rsquo;s incinerated, and you get a Certificate of Destruction. Large quantities of API or multiple lots can get a <a href="/get-a-quote/?role=Compounding">custom quote</a>.</p>
<p>If any of your GLP-1 preparations were combined with a controlled substance or a hazardous drug, that ingredient decides the stream. See <a href="/blog/expired-compounded-medication-disposal/">expired compounded preparations</a>.</p>

<h2 id="clinics">For clinics holding compounded vials</h2>
<p>Weight-loss clinics and med spas that bought compounded vials can send unused and expired vials in a pharmaceutical waste kit, and used syringes in a <a href="/shop/sharps-mail-back-kit/">sharps container</a> (from ${SHARPS_FROM}). See <a href="/blog/glp-1-vial-disposal-for-clinics/">GLP-1 vial disposal for clinics</a> and <a href="/blog/glp1-pen-disposal/">GLP-1 pen disposal</a>.</p>

<h2 id="records">Document it</h2>
<ul>
<li>List each product, strength, lot and quantity when you pack.</li>
<li>Keep the Certificate of Destruction with your compounding or inventory records.</li>
<li>For 503B facilities, file it with the batch records. See <a href="/blog/503b-outsourcing-facility-waste-disposal/">503B batch destruction</a>.</li>
</ul>
<p>If a state board or FDA investigator asks where the product went, the certificate answers it.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Compounded GLP-1 Disposal" }]} />
              <span className="eyebrow">Compounding · GLP-1</span>
              <h1 className="ph1">Leftover Compounded Semaglutide and Tirzepatide: How to Dispose of It</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "When FDA declared the semaglutide and tirzepatide shortages over, its grace periods for compounding copies of those drugs ended in 2025. Many pharmacies, outsourcing facilities and clinics were left holding API, vials and finished product. Here&rsquo;s how to get rid of it properly and keep the paperwork that shows you did." }} />

              <KitCTA cat="pharma" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="pharma" place="end" />
                <div className="postcta">
                  <h3>Clear out leftover GLP-1 stock the right way.</h3>
                  <p>{`Ship semaglutide and tirzepatide API and vials for incineration and keep a Certificate of Destruction for your records.`}</p>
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

                <RelatedPosts slug="compounded-semaglutide-tirzepatide-disposal" />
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
