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

const PATH = "/blog/503b-outsourcing-facility-waste-disposal";
const TITLE = "503B Outsourcing Facility Waste Disposal and Batch Destruction";
const DESC = "How 503B outsourcing facilities destroy rejected, expired, quarantined and recalled batches, expired API and hazardous drug waste, and document each lot for cGMP records, FDA inspections and DEA.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How do 503B outsourcing facilities destroy rejected batches?",
  "a": "Sort each lot by contents (non-hazardous, controlled or hazardous), ship it for incineration through the right stream, and file the Certificate of Destruction with the batch record or investigation."
 },
 {
  "q": "What records do I need when destroying a batch?",
  "a": "Product, strength, lot number, quantity, the reason, who packed it, the date and the Certificate of Destruction. Keep them with the batch record."
 },
 {
  "q": "Can you destroy controlled substance lots from a 503B?",
  "a": "Yes. Controlled lots and APIs go in a Controlled Substance Mail-Back Kit, and we handle all of the DEA paperwork. Large lots can get a custom quote."
 },
 {
  "q": "Can you handle a recall?",
  "a": "Yes. We can quote destruction for recalled and returned product and provide a Certificate of Destruction for your recall file."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#batches">Rejected, expired and recalled batches</a></li>
<li><a href="#document">Documenting destruction for cGMP</a></li>
<li><a href="#controlled">Controlled substance batches and APIs</a></li>
<li><a href="#hd">Hazardous drug batches</a></li>
<li><a href="#other">Expired API, cleanroom and other waste</a></li>
<li><a href="#volume">Large lots and recurring programs</a></li></ol></div>
${BUY_PHARMA}
<h2 id="batches">Rejected, expired and recalled batches</h2>
<ul>
<li><strong>Failed release testing</strong> (sterility, endotoxin, potency): the lot is rejected and destroyed.</li>
<li><strong>Quarantined product</strong> that can&rsquo;t be released after an investigation.</li>
<li><strong>Recalls</strong>: returned and on-hand product from the recalled lots.</li>
<li><strong>Expired inventory</strong> that passed its beyond-use date before it shipped.</li>
<li><strong>Returns</strong> from customers that can&rsquo;t be redistributed.</li>
</ul>
<p>Every one of these goes out by its contents: non-hazardous, controlled or hazardous. Non-hazardous, non-controlled lots go in <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kits</a> (from ${PHARMA_FROM}) for incineration.</p>

<h2 id="document">Documenting destruction for cGMP</h2>
<p>Under FDA&rsquo;s current good manufacturing practice rules, the disposition of rejected, returned and recalled product has to be recorded. A destruction record closes the loop on each lot. For every shipment, keep:</p>
<ul>
<li>Product, strength, lot or batch number and quantity.</li>
<li>The reason: rejected, expired, recalled or returned.</li>
<li>Who packed it, the date and the tracking number.</li>
<li>The Certificate of Destruction, filed with the batch record or investigation.</li>
</ul>
<p>List lot numbers when you pack, and your Certificate of Destruction ties back to them.</p>

<h2 id="controlled">Controlled substance batches and APIs</h2>
<p>Lots containing a controlled substance, and controlled APIs, stay under your DEA registration until they&rsquo;re destroyed.</p>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack it, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, it&rsquo;s destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction.</p>
<p>More detail: <a href="/blog/controlled-substance-api-disposal/">controlled substance API disposal</a>.</p>

<h2 id="hd">Hazardous drug batches</h2>
<p>Hazardous drug lots and bulk hazardous API are hazardous waste, and they go in black hazardous waste containers, not trace containers. Trace-contaminated items from HD compounding go in yellow <a href="/shop/trace-chemo-mail-back-kit/">trace chemo containers</a>. Check with your state whether EPA&rsquo;s Subpart P or the standard hazardous waste generator rules apply to your facility.</p>

<h2 id="other">Expired API, cleanroom and other waste</h2>
<ul>
<li><a href="/blog/expired-api-bulk-drug-substance-disposal/">Expired API and bulk drug substances</a>.</li>
<li><a href="/blog/usp-797-cleanroom-waste-disposal/">Cleanroom and garbing waste</a>.</li>
<li><a href="/blog/hazardous-drug-spill-and-c-pec-wipe-disposal/">Spill kits and C-PEC wipes</a>.</li>
<li>Sharps go in a <a href="/shop/sharps-mail-back-kit/">sharps container</a>.</li>
</ul>

<h2 id="volume">Large lots and recurring programs</h2>
<p>Outsourcing facilities often destroy more than a kit holds. We size programs by volume and cadence: kits on a schedule for routine expirations, and <a href="/get-a-quote/?role=503B">custom quotes</a> for full-lot destruction, recalls or multi-site programs. Every shipment comes with a Certificate of Destruction.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "503B Waste & Batch Destruction" }]} />
              <span className="eyebrow">503B · Outsourcing Facilities</span>
              <h1 className="ph1">503B Outsourcing Facility Waste Disposal and Batch Destruction</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>7 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "An outsourcing facility doesn&rsquo;t just throw out a few expired syringes. It destroys whole lots: batches that fail release testing, quarantined product, recalls and expired inventory, and each one has to close in the quality records. Here&rsquo;s how 503B facilities handle batch destruction and every other waste stream." }} />

              <KitCTA cat="pharma" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="pharma" place="end" />
                <div className="postcta">
                  <h3>Close every lot with a Certificate of Destruction.</h3>
                  <p>{`Rejected, expired and recalled batches destroyed and documented. Kits for routine expirations, custom quotes for full lots and recalls.`}</p>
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

                <RelatedPosts slug="503b-outsourcing-facility-waste-disposal" />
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
