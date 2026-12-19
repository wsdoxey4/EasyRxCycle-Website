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

const PATH = "/blog/expired-compounded-medication-disposal";
const TITLE = "Expired Compounded Medications: Disposal After the Beyond-Use Date";
const DESC = "What compounding pharmacies, outsourcing facilities and clinics do with compounded preparations past their beyond-use date: how to sort them by ingredient, document the destruction, and ship them out.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "What do you do with compounded medication past its beyond-use date?",
  "a": "Pull it from stock, record it, and send it for destruction through the stream its strictest ingredient requires: controlled, hazardous or non-hazardous pharmaceutical waste."
 },
 {
  "q": "Is a beyond-use date the same as an expiration date?",
  "a": "Not exactly. Manufacturers set expiration dates; compounders set beyond-use dates under USP 795 or 797. Once either passes, the product is waste."
 },
 {
  "q": "Can expired compounded testosterone go in a pharmaceutical waste kit?",
  "a": "No. Testosterone is Schedule III, so it needs DEA-compliant destruction. Use a controlled substance kit; we handle all of the DEA paperwork."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#bud">Beyond-use date vs. expiration date</a></li>
<li><a href="#sort">Sort by the ingredient that matters most</a></li>
<li><a href="#record">Record it</a></li>
<li><a href="#ship">Ship it out</a></li>
<li><a href="#clinics">For clinics and med spas</a></li></ol></div>
<h2 id="bud">Beyond-use date vs. expiration date</h2>
<p>A manufacturer&rsquo;s product has an expiration date. A compounded preparation has a beyond-use date (BUD), set under USP &lt;795&gt; or &lt;797&gt;, after which it can&rsquo;t be used. For disposal, they work the same way: once the date passes, the product is waste.</p>

<h2 id="sort">Sort by the ingredient that matters most</h2>
<p>A preparation goes in the strictest stream that any of its ingredients requires:</p>
<ol>
<li><strong>Contains a controlled substance</strong> (testosterone, ketamine, an opioid, a benzodiazepine): controlled substance destruction with DEA records. See <a href="/blog/controlled-substance-api-disposal/">controlled API disposal</a>.</li>
<li><strong>Contains an RCRA-listed or hazardous drug</strong>: hazardous waste. Trace-contaminated items go in <a href="/shop/trace-chemo-mail-back-kit/">trace chemo containers</a>.</li>
<li><strong>Everything else</strong>: a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a> (from ${PHARMA_FROM}) for incineration.</li>
</ol>

<h2 id="record">Record it</h2>
<ul>
<li>Note the preparation, lot or prescription number, quantity and reason (expired) when you pull it.</li>
<li>For controlled preparations, keep it secure and on your records until it ships.</li>
<li>Keep the Certificate of Destruction with your compounding records.</li>
</ul>

${BUY_PHARMA}
<h2 id="ship">Ship it out</h2>
<p>Most compounders keep a pharmaceutical waste kit open and ship it when it&rsquo;s full, and put kits on auto-ship to save 20%. Controlled preparations go in a controlled substance kit, and we handle all of the DEA paperwork.</p>

<h2 id="clinics">For clinics and med spas</h2>
<p>Clinics that buy compounded vials (hormones, GLP-1s, vitamins, peptides) end up with expired vials too. The same sorting applies. Expired controlled preparations, such as testosterone, go for DEA-compliant destruction; everything else goes in a pharmaceutical waste kit. See <a href="/blog/testosterone-disposal/">testosterone disposal</a> and <a href="/blog/compounded-semaglutide-tirzepatide-disposal/">compounded semaglutide disposal</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Expired Compounded Medications" }]} />
              <span className="eyebrow">Compounding · Beyond-Use Dates</span>
              <h1 className="ph1">Expired Compounded Medications: Disposal After the Beyond-Use Date</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>5 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Compounded preparations have short beyond-use dates, so expired product is a daily fact of life for compounders and the clinics that buy from them. Once the date passes, the preparation can&rsquo;t be dispensed or administered. Here&rsquo;s how to sort it, record it and get it destroyed." }} />

              <KitCTA cat="pharma" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="pharma" place="end" />
                <div className="postcta">
                  <h3>Make expired preparations a non-event.</h3>
                  <p>{`Keep a pharmaceutical waste kit open, ship it when it&rsquo;s full, and get a Certificate of Destruction every time.`}</p>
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

                <RelatedPosts slug="expired-compounded-medication-disposal" />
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
