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

const PATH = "/blog/hazardous-drug-spill-and-c-pec-wipe-disposal";
const TITLE = "Hazardous Drug Spill Kit and C-PEC Wipe Disposal (USP 800)";
const DESC = "Where hazardous drug spill cleanup materials, used spill kits, and C-PEC deactivation and cleaning wipes go: trace (yellow) vs. hazardous (black) waste, how USP 800 frames disposal, and what to document.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Where do C-PEC cleaning wipes go?",
  "a": "Wipes from routine deactivation, decontamination and cleaning of the C-PEC usually go in yellow trace chemo containers. Wipes that pick up visible drug or clean up a spill go in hazardous waste."
 },
 {
  "q": "How do you dispose of a used hazardous drug spill kit?",
  "a": "Spill cleanup materials, pads, broken glass and the PPE used are generally managed as hazardous (black) waste, double-bagged and labeled. If the drug is P- or U-listed, it&rsquo;s RCRA hazardous waste."
 },
 {
  "q": "What does USP 800 require for hazardous drug waste disposal?",
  "a": "That all HD waste, including unused drug and trace-contaminated PPE and materials, be disposed of according to federal, state and local rules, by trained staff."
 },
 {
  "q": "Is a 3% residue the rule for trace waste?",
  "a": "It&rsquo;s a common benchmark for an &ldquo;empty&rdquo; container, but containers that held P-listed drugs have their own rules under EPA&rsquo;s Subpart P. Follow your HD policy and state rules."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#rule">Trace vs. bulk: the rule of thumb</a></li>
<li><a href="#routine">Routine C-PEC deactivation and cleaning wipes</a></li>
<li><a href="#spill">Spill cleanup and used spill kits</a></li>
<li><a href="#usp">What USP 800 says about disposal</a></li>
<li><a href="#records">What to document</a></li></ol></div>
<h2 id="rule">Trace vs. bulk: the rule of thumb</h2>
<div style="overflow-x:auto"><table>
<thead><tr><th>Trace (yellow)</th><th>Hazardous / bulk (black)</th></tr></thead>
<tbody>
<tr><td>Items with only residual contamination: empty HD vials, syringes and IV sets, gloves, gowns, liners, routine cleaning wipes</td><td>Partial vials, unused HD, P- and U-listed drug waste, and anything from a spill</td></tr>
</tbody></table></div>
<p>A common benchmark for &ldquo;empty&rdquo; is no more than 3% of the original contents left, but containers that held P-listed drugs have their own rules under EPA&rsquo;s Subpart P. Your HD policy and state rules decide; when in doubt, use the hazardous container.</p>

${BUY_CHEMO}
<h2 id="routine">Routine C-PEC deactivation and cleaning wipes</h2>
<p>Wipes and pads from routine deactivation, decontamination, cleaning and disinfection of the C-PEC, along with the gloves and gowns worn, usually go in yellow trace containers. Our <a href="/shop/trace-chemo-mail-back-kit/">Trace Chemo Mail-Back Kits</a> start at ${CHEMO_FROM}. Wipes that pick up visible drug, or that clean a C-PEC after a spill inside it, go in hazardous waste.</p>

<h2 id="spill">Spill cleanup and used spill kits</h2>
<ul>
<li>Spill cleanup materials, absorbent pads, broken vial glass and the PPE worn to clean a spill are generally managed as hazardous (black) waste, because a spill is more than trace contamination.</li>
<li>Collect glass with a scoop into a puncture-resistant container first.</li>
<li>Double-bag spill waste, seal it, and label it as hazardous drug waste.</li>
<li>If the drug is RCRA P- or U-listed, it&rsquo;s RCRA hazardous waste. Check the <a href="/blog/rcra-p-list-u-list-pharmaceuticals/">P- and U-lists</a>.</li>
<li>Restock the spill kit right away.</li>
</ul>

<h2 id="usp">What USP 800 says about disposal</h2>
<p>USP &lt;800&gt; doesn&rsquo;t create its own waste categories. It requires that all hazardous drug waste, including unused HDs and trace-contaminated PPE and materials, be disposed of according to applicable federal, state and local rules, and that staff who handle HD waste be trained. Our <a href="/resources/usp-800/">USP 800 guide</a> covers the rest of the standard.</p>

<h2 id="records">What to document</h2>
<ul>
<li>A spill report: drug, amount, location, who cleaned it, PPE used and any exposure.</li>
<li>C-PEC cleaning logs showing the deactivation, decontamination, cleaning and disinfection steps.</li>
<li>Certificates of Destruction for trace and hazardous waste shipments.</li>
<li>Training records for spill response and HD waste handling.</li>
</ul>
<p>Compounding pharmacy? See <a href="/blog/compounding-pharmacy-waste-disposal/">compounding pharmacy waste disposal</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "HD Spill & C-PEC Wipe Disposal" }]} />
              <span className="eyebrow">USP 800 · Hazardous Drugs</span>
              <h1 className="ph1">Hazardous Drug Spill Kit and C-PEC Wipe Disposal</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>5 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Two questions come up in every USP 800 training: where do the wipes from cleaning the biological safety cabinet go, and where does a used spill kit go? The answer depends on how much drug is on them. Here&rsquo;s the rule of thumb most facilities use, and what to document." }} />

              <KitCTA cat="chemo" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="chemo" place="end" />
                <div className="postcta">
                  <h3>Trace chemo containers that mail back.</h3>
                  <p>{`Yellow trace chemo kits for routine HD waste, with prepaid return and a Certificate of Destruction for your USP 800 records.`}</p>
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

                <RelatedPosts slug="hazardous-drug-spill-and-c-pec-wipe-disposal" />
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
