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

const PATH = "/blog/compounding-pharmacy-waste-disposal";
const TITLE = "Compounding Pharmacy Waste Disposal: Every Stream, Explained (503A and 503B)";
const DESC = "How compounding pharmacies and outsourcing facilities dispose of expired API and bulk drug substances, expired compounded preparations, hazardous drug waste, controlled substances, sharps and cleanroom waste, with the rules behind each and the records to keep.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How do compounding pharmacies dispose of expired API?",
  "a": "Sort it first. Controlled APIs go for DEA-compliant destruction, hazardous and RCRA-listed APIs go in hazardous waste, and everything else goes in a pharmaceutical waste kit for incineration. Never the trash or the drain."
 },
 {
  "q": "Where does hazardous drug waste go in a compounding pharmacy?",
  "a": "Trace-contaminated items go in yellow trace chemo containers. Bulk hazardous drug, partial vials and spill cleanup go in black hazardous waste containers, following USP 800 and federal, state and local rules."
 },
 {
  "q": "Is cleanroom garb regulated medical waste?",
  "a": "Not from non-hazardous compounding. Garb, wipes and packaging are usually ordinary trash. Garb from hazardous drug compounding is trace hazardous drug waste."
 },
 {
  "q": "Who enforces compounding waste rules?",
  "a": "DEA for controlled substances, EPA and your state for hazardous waste, your state board of pharmacy for USP chapters, FDA for 503B cGMP, and OSHA for worker safety."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#streams">Compounding waste streams at a glance</a></li>
<li><a href="#api">Expired API and bulk drug substances</a></li>
<li><a href="#bud">Preparations past their beyond-use date</a></li>
<li><a href="#hd">Hazardous drug waste (USP 800)</a></li>
<li><a href="#controlled">Controlled substances and controlled APIs</a></li>
<li><a href="#cleanroom">Cleanroom and non-hazardous waste</a></li>
<li><a href="#rules">Whose rules apply</a></li>
<li><a href="#records">Records to keep</a></li></ol></div>
<h2 id="streams">Compounding waste streams at a glance</h2>
<div style="overflow-x:auto"><table>
<thead><tr><th>What you have</th><th>Where it goes</th></tr></thead>
<tbody>
<tr><td>Non-hazardous, non-controlled drug or API</td><td><a href="/shop/pharmaceutical-waste-mail-back-kit/">Pharmaceutical waste kit</a> (incineration)</td></tr>
<tr><td>Controlled substance (finished product or API)</td><td><a href="/shop/controlled-substance-mail-back-kit/">Controlled substance kit</a>, with DEA records</td></tr>
<tr><td>Trace-contaminated hazardous drug items (empty vials, PPE, wipes, tubing)</td><td><a href="/shop/trace-chemo-mail-back-kit/">Trace chemo container</a> (yellow)</td></tr>
<tr><td>RCRA hazardous drug (P- or U-listed, or characteristic) and bulk hazardous drug</td><td>Hazardous waste container (black)</td></tr>
<tr><td>Needles, syringes, broken glass</td><td><a href="/shop/sharps-mail-back-kit/">Sharps container</a></td></tr>
</tbody></table></div>
<p>Cleanroom garb, wipes and packaging from non-hazardous compounding are usually ordinary trash. Bulk solvents and chemicals such as alcohols are typically hazardous chemical waste handled by a chemical waste vendor.</p>

${BUY_PHARMA}
<h2 id="api">Expired API and bulk drug substances</h2>
<p>Bulk powders and liquids expire, get discontinued from your formulary, or fail testing. An expired API is still a drug, so it can&rsquo;t go in the trash or down the drain. Sort it first:</p>
<ul>
<li><strong>Controlled APIs</strong> (testosterone, ketamine, opioid powders and others) are inventory under your DEA registration. See <a href="/blog/controlled-substance-api-disposal/">controlled substance API disposal</a>.</li>
<li><strong>Hazardous APIs</strong> on the NIOSH list, and any that are RCRA P- or U-listed or meet a hazardous characteristic, go in hazardous waste.</li>
<li><strong>Everything else</strong> goes in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a> (from ${PHARMA_FROM}) for incineration.</li>
</ul>
<p>More detail: <a href="/blog/expired-api-bulk-drug-substance-disposal/">expired API and bulk drug substance disposal</a>.</p>

<h2 id="bud">Preparations past their beyond-use date</h2>
<p>Anything past its beyond-use date can&rsquo;t be dispensed, and it follows the same sorting as its ingredients: controlled, hazardous or non-hazardous. Record the destruction against the compounding record or batch so your counts close. See <a href="/blog/expired-compounded-medication-disposal/">expired compounded preparations</a>.</p>

<h2 id="hd">Hazardous drug waste (USP 800)</h2>
<p>USP &lt;800&gt; requires all hazardous drug waste to be disposed of according to federal, state and local rules, and it requires the staff who remove that waste to be trained. In practice:</p>
<ul>
<li><strong>Trace waste</strong> (empty HD vials and syringes, gloves, gowns, liners, routine C-PEC cleaning wipes) goes in yellow <a href="/shop/trace-chemo-mail-back-kit/">trace chemo containers</a> (from ${CHEMO_FROM}).</li>
<li><strong>Bulk HD waste</strong>, partial vials and spill cleanup goes in hazardous (black) containers, especially when the drug is RCRA-listed.</li>
<li>See <a href="/blog/hazardous-drug-spill-and-c-pec-wipe-disposal/">spill and C-PEC wipe disposal</a> and our <a href="/resources/usp-800/">USP 800 guide</a>.</li>
</ul>

<h2 id="controlled">Controlled substances and controlled APIs</h2>
<p>Expired finished product, controlled APIs and expired preparations containing a controlled substance stay locked and on your records until they go for DEA-compliant destruction.</p>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack it, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, it&rsquo;s destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction.</p>
<p>Large or multi-lot clean-outs can get a <a href="/get-a-quote/?role=Compounding">custom quote</a>.</p>

<h2 id="cleanroom">Cleanroom and non-hazardous waste</h2>
<p>Garb, sterile wipes, packaging and empty containers from non-hazardous sterile compounding aren&rsquo;t regulated medical waste. Remove them from the cleanroom often and in a way that doesn&rsquo;t compromise the classified area. See <a href="/blog/usp-797-cleanroom-waste-disposal/">USP 797 cleanroom waste</a>.</p>

<h2 id="rules">Whose rules apply</h2>
<ul>
<li><strong>DEA</strong>: controlled substances, including APIs.</li>
<li><strong>EPA</strong>: hazardous waste pharmaceuticals (RCRA, and Subpart P for healthcare facilities including pharmacies), plus the sewer ban.</li>
<li><strong>USP &lt;795&gt;, &lt;797&gt; and &lt;800&gt;</strong>: enforced through your state board of pharmacy.</li>
<li><strong>FDA</strong>: for 503B outsourcing facilities, cGMP records for rejected and recalled lots. See <a href="/blog/503b-outsourcing-facility-waste-disposal/">503B waste and batch destruction</a>.</li>
<li><strong>OSHA</strong>: sharps, hazard communication and worker exposure.</li>
</ul>

<h2 id="records">Records to keep</h2>
<ul>
<li>Certificates of Destruction for every shipment, tied to lot or batch numbers.</li>
<li>DEA records for every controlled substance destroyed.</li>
<li>Your hazardous drug list and assessments of risk, reviewed at least every 12 months.</li>
<li>Training records for staff who handle HD waste.</li>
</ul>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Compounding Pharmacy Waste" }]} />
              <span className="eyebrow">Compounding · Waste Guide</span>
              <h1 className="ph1">Compounding Pharmacy Waste Disposal: Every Stream, Explained</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>9 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "A compounding pharmacy generates waste a retail pharmacy never sees: expired bulk powders, preparations past their beyond-use date, hazardous drug waste from the C-PEC, controlled substance APIs, and cleanroom garb. Each stream follows different rules. Here&rsquo;s where each one goes, what inspectors check, and how to keep it simple." }} />

              <KitCTA cat="pharma" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="pharma" place="end" />
                <div className="postcta">
                  <h3>One vendor for every compounding waste stream.</h3>
                  <p>{`Expired API, expired preparations, hazardous drug waste and controlled substances, all by prepaid mail-back, with a Certificate of Destruction every time.`}</p>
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

                <RelatedPosts slug="compounding-pharmacy-waste-disposal" />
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
