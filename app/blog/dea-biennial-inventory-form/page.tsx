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

const PATH = "/blog/dea-biennial-inventory-form";
const TITLE = "DEA Biennial Inventory Form: Free Template and Requirements (2026)";
const DESC = "A free DEA biennial inventory form template plus the requirements: when to take it, exact vs estimated counts, Schedule II separation, what to record, and what to do with expired stock you count.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Is there an official DEA biennial inventory form?",
  "a": "No. DEA sets what the inventory must contain but doesn't publish a form. Practices use their own form or a template like this one."
 },
 {
  "q": "How often is the DEA biennial inventory required?",
  "a": "At least every two years. You choose the date within that window."
 },
 {
  "q": "Do I count Schedule III to V drugs exactly?",
  "a": "Opened containers may be estimated, unless the container holds more than 1,000 tablets or capsules. Schedule II must always be counted exactly."
 },
 {
  "q": "Do I send the biennial inventory to DEA?",
  "a": "No. Keep it on site for at least two years and produce it if DEA asks."
 },
 {
  "q": "Do expired drugs go on the inventory?",
  "a": "Yes. Count everything on hand, including expired stock awaiting destruction. Then ship it out so it's off the next count."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#download">Download the free form</a></li>
<li><a href="#when">When to take it</a></li>
<li><a href="#how">Exact vs estimated counts</a></li>
<li><a href="#show">What the inventory must show</a></li>
<li><a href="#expired">What to do with expired stock you count</a></li></ol></div>
<h2 id="download">Download the free form</h2>
<div class="kitcta kitcta-top" style="margin:22px 0"><div class="kitcta-txt"><span class="kitcta-eye">Free download</span><b>DEA Biennial Inventory Form (Template)</b><p>Separate sheets for Schedule II (exact count) and Schedules III to V, with registrant, date and opening/close-of-business fields. Instructions on page 1.</p></div><div class="kitcta-act"><span class="kitcta-price">Free PDF</span><a class="btn btn-primary" href="/downloads/dea-biennial-inventory-form.pdf" data-cta="template_download" target="_blank" rel="noopener">Download the PDF <span class="ar">→</span></a></div></div>
<h2 id="when">When to take it</h2>
<p>At least every two years from your last inventory (or from your initial inventory if you&rsquo;re newly registered). You can pick any date in that window, and many practices use the same date every cycle. Record whether you counted at the <strong>opening or close of business</strong>.</p>
<p>You also need an inventory when you first register, when a drug is newly added to a schedule, and when a registration ends or transfers (see <a href="/blog/dea-registration-changes/">DEA registration changes</a>).</p>
<h2 id="how">Exact vs estimated counts</h2>
<ul>
<li><strong>Schedule II:</strong> an exact count of every unit.</li>
<li><strong>Schedules III to V:</strong> an estimate is allowed for opened containers, unless the container holds more than 1,000 tablets or capsules. Then it must be counted exactly.</li>
<li><strong>Unopened containers:</strong> the number of containers and the size of each.</li>
</ul>
<h2 id="show">What the inventory must show</h2>
<ul>
<li>Registrant name and registered address, and the date and time (opening or close of business).</li>
<li>For each product: drug name, strength, dosage form, container size and quantity.</li>
<li>Schedule II listed separately from Schedules III to V.</li>
<li>Everything on hand, including expired and damaged stock awaiting destruction.</li>
</ul>
<p>Keep it on site with your other DEA records for at least two years. There&rsquo;s nothing to file with DEA, but an investigator will ask for it. It&rsquo;s the first item on our <a href="/blog/dea-inspection-checklist/">DEA inspection checklist</a>, and it should agree with your <a href="/blog/controlled-substance-log-template/">controlled substance logs</a>.</p>
${BUY_CTL}
<h2 id="expired">What to do with expired stock you count</h2>
<p>Inventory day is when practices find the expired vials at the back of the safe. They have to be counted like everything else, and they stay on your books until they&rsquo;re destroyed.</p>
<p>The cleanest move is to ship them out right after the count, so they aren&rsquo;t on the next one. Pack a <a href="/shop/controlled-substance-mail-back-kit/">controlled substance mail-back kit</a>, ship it back prepaid, and <strong>we handle all of the DEA paperwork</strong>. Kits start at ${CTL_FROM}.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "DEA Biennial Inventory Form" }]} />
              <span className="eyebrow">Free Template</span>
              <h1 className="ph1">DEA Biennial Inventory Form: Free Template and Requirements</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Every DEA registrant has to take a full inventory of controlled substances at least every two years. DEA doesn&rsquo;t publish a form for it, so practices make their own. Here&rsquo;s a free template and exactly what it needs to show." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Counted the expired stock? Ship it out.</h3>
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

                <RelatedPosts slug="dea-biennial-inventory-form" />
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
