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

const PATH = "/blog/expired-api-bulk-drug-substance-disposal";
const TITLE = "How to Dispose of Expired API and Bulk Drug Substances (Compounding)";
const DESC = "How compounding pharmacies and 503B facilities dispose of expired, discontinued or failed active pharmaceutical ingredients and bulk powders: how to sort them, what never to do, and how to ship them for incineration with a Certificate of Destruction.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How do you dispose of expired API?",
  "a": "Sort it as controlled, RCRA hazardous, NIOSH hazardous or non-hazardous, then send it for destruction through the matching stream. Non-hazardous API goes in a pharmaceutical waste kit for incineration."
 },
 {
  "q": "Can expired API go in the trash?",
  "a": "No. Bulk drug substance is concentrated drug. Businesses need to send it for destruction, never the trash or the drain."
 },
 {
  "q": "Is semaglutide API hazardous waste?",
  "a": "Semaglutide and tirzepatide are not controlled and are not RCRA-listed, so they&rsquo;re typically non-hazardous pharmaceutical waste destroyed by incineration. Check your state&rsquo;s rules."
 },
 {
  "q": "What about expired testosterone powder?",
  "a": "Testosterone is Schedule III, so expired powder needs DEA-compliant destruction. With our controlled substance kit, we handle all of the DEA paperwork."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#sort">Sort the API first</a></li>
<li><a href="#never">What not to do</a></li>
<li><a href="#pack">How to pack bulk powders and liquids</a></li>
<li><a href="#ship">Ship it for destruction</a></li>
<li><a href="#prevent">Keep expired API down</a></li></ol></div>
<h2 id="sort">Sort the API first</h2>
<div style="overflow-x:auto"><table>
<thead><tr><th>Type of API</th><th>Examples</th><th>Where it goes</th></tr></thead>
<tbody>
<tr><td><strong>Controlled</strong></td><td>Testosterone, ketamine, morphine, hydromorphone, oxandrolone</td><td>Controlled substance destruction with DEA records. See <a href="/blog/controlled-substance-api-disposal/">controlled API disposal</a>.</td></tr>
<tr><td><strong>RCRA hazardous</strong></td><td>P- or U-listed drugs such as warfarin above 0.3%, nicotine, many chemotherapy agents; or ignitable, corrosive or toxic</td><td>Hazardous waste container (black). See the <a href="/blog/rcra-p-list-u-list-pharmaceuticals/">P- and U-lists</a>.</td></tr>
<tr><td><strong>NIOSH hazardous, not RCRA</strong></td><td>Many hormones and antineoplastics not on the P- or U-list</td><td>Managed as hazardous drug waste per your HD policy</td></tr>
<tr><td><strong>Non-hazardous</strong></td><td>Most antibiotics, NSAIDs, vitamins, semaglutide and tirzepatide, excipient-grade drugs</td><td><a href="/shop/pharmaceutical-waste-mail-back-kit/">Pharmaceutical waste kit</a> for incineration</td></tr>
</tbody></table></div>
<p>Use the safety data sheet and our <a href="/drug-hazardous-lookup/">hazardous drug lookup</a> to check each one.</p>

<h2 id="never">What not to do</h2>
<ul>
<li>Don&rsquo;t put powders in the trash, even mixed with kitty litter or coffee grounds. That household method isn&rsquo;t for businesses.</li>
<li>Don&rsquo;t wash API down a sink. EPA bans sewering hazardous waste pharmaceuticals, and most states discourage sewering any drug.</li>
<li>Don&rsquo;t mix controlled API with non-controlled waste.</li>
<li>Don&rsquo;t sell or transfer expired API to another compounder.</li>
</ul>

<h2 id="pack">How to pack bulk powders and liquids</h2>
<ul>
<li>Leave API in its original, closed container with the label and lot number visible.</li>
<li>Bag any container that is opened or damaged.</li>
<li>Pack liquids upright with absorbent material.</li>
<li>Keep incompatible chemicals apart, and never combine powders.</li>
<li>List each item, lot and approximate quantity on your packing record.</li>
</ul>

${BUY_PHARMA}
<h2 id="ship">Ship it for destruction</h2>
<p>Non-hazardous, non-controlled API goes in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">Pharmaceutical Waste Mail-Back Kit</a> (from ${PHARMA_FROM}), prepaid both ways, incinerated, with a Certificate of Destruction that lists what you sent. Controlled API goes in a controlled substance kit, and we handle all of the DEA paperwork. For a large clean-out of many containers, <a href="/get-a-quote/?role=Compounding">get a custom quote</a>.</p>

<h2 id="prevent">Keep expired API down</h2>
<ul>
<li>Buy smaller containers of slow-moving APIs.</li>
<li>Track expiration and retest dates in your inventory system and review them monthly.</li>
<li>Remove discontinued formulas&rsquo; APIs promptly instead of letting them age on the shelf.</li>
</ul>
<p>The full picture is in <a href="/blog/compounding-pharmacy-waste-disposal/">compounding pharmacy waste disposal</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Expired API Disposal" }]} />
              <span className="eyebrow">Compounding · Bulk Drug Substances</span>
              <h1 className="ph1">How to Dispose of Expired API and Bulk Drug Substances</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Every compounder ends up with bulk powders that expired, failed a certificate of analysis, or came off the formulary. Active pharmaceutical ingredients are concentrated drug, so they need more care than finished product, not less. Here&rsquo;s how to sort them and get them destroyed." }} />

              <KitCTA cat="pharma" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="pharma" place="end" />
                <div className="postcta">
                  <h3>Clear the expired powders off your shelf.</h3>
                  <p>{`Ship expired and discontinued API for incineration and get a Certificate of Destruction that lists every container.`}</p>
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

                <RelatedPosts slug="expired-api-bulk-drug-substance-disposal" />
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
