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

const PATH = "/blog/dental-office-waste-disposal";
const TITLE = "Dental Office Waste Disposal: Every Waste Stream, Explained (2026)";
const DESC = "How a dental office disposes of sharps, anesthetic carpules, biohazard, extracted teeth, amalgam, x-ray waste, expired drugs and oral sedation controlled substances. The rules, the containers, and mail-back vs. a hauler.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How do dental offices dispose of sharps?",
  "a": "Needles, blades, burs, files, ortho wire and broken carpules go into a rigid, labeled sharps container at the chair. When it reaches the fill line, it&rsquo;s sealed and sent for treatment, either by mail-back or a hauler, and you keep the Certificate of Destruction."
 },
 {
  "q": "Are used anesthetic carpules sharps or pharmaceutical waste?",
  "a": "Used carpules with blood go in the sharps container, and because the glass can break, many offices put all used carpules there. Unused, expired carpules are pharmaceutical waste."
 },
 {
  "q": "How do you dispose of extracted teeth?",
  "a": "Teeth without amalgam go in regulated medical waste or the sharps container. Teeth with amalgam fillings go to an amalgam recycler, because incinerating them releases mercury."
 },
 {
  "q": "Is bloody gauze biohazard waste in a dental office?",
  "a": "Only if it&rsquo;s saturated, so blood would drip or could be squeezed out. Lightly spotted gauze, gloves and bibs are usually regular trash, but check your state&rsquo;s rules."
 },
 {
  "q": "What do I do with expired sedation drugs?",
  "a": "Triazolam, midazolam, diazepam and other controlled substances stay locked and on your log until they&rsquo;re destroyed through a DEA-registered service. With our controlled substance kit, we handle all of the DEA paperwork."
 },
 {
  "q": "How do I dispose of old dental equipment?",
  "a": "Disinfect it, remove any sharps, drugs and amalgam traps, and send it to an equipment recycler, dealer take-back or resale. X-ray heads contain oil and sometimes lead and may need to be reported when removed."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#streams">Dental waste streams at a glance</a></li>
<li><a href="#sharps">Sharps and anesthetic carpules</a></li>
<li><a href="#bio">Biohazard and extracted teeth</a></li>
<li><a href="#amalgam">Amalgam and x-ray waste</a></li>
<li><a href="#drugs">Expired drugs and oral sedation controlled substances</a></li>
<li><a href="#equipment">Old dental equipment</a></li>
<li><a href="#records">Records and training</a></li>
<li><a href="#choose">Mail-back vs. a hauler for dental offices</a></li></ol></div>
<h2 id="streams">Dental waste streams at a glance</h2>
<div style="overflow-x:auto"><table>
<thead><tr><th>Stream</th><th>Examples</th><th>Route</th></tr></thead>
<tbody>
<tr><td><strong>Sharps</strong></td><td>Needles, scalpel blades, burs, endo files, orthodontic wire, broken glass carpules</td><td>Sharps container, then <a href="/shop/sharps-mail-back-kit/">mail-back</a> or a hauler</td></tr>
<tr><td><strong>Biohazard</strong></td><td>Blood-soaked gauze and cotton rolls you could wring out, tissue</td><td>Red bag, then <a href="/shop/biohazard-mail-back-kit/">mail-back</a> or a hauler</td></tr>
<tr><td><strong>Extracted teeth</strong></td><td>Teeth without amalgam / teeth with amalgam</td><td>Biohazard or sharps / amalgam recycler</td></tr>
<tr><td><strong>Amalgam</strong></td><td>Separator contents, capsules, chairside traps, scrap</td><td>Amalgam recycler</td></tr>
<tr><td><strong>Imaging</strong></td><td>Fixer, developer, lead foil, old lead aprons</td><td>Hazardous waste or recycling</td></tr>
<tr><td><strong>Expired drugs</strong></td><td>Anesthetic, antibiotics, emergency kit drugs</td><td><a href="/shop/pharmaceutical-waste-mail-back-kit/">Pharmaceutical waste kit</a></td></tr>
<tr><td><strong>Controlled substances</strong></td><td>Triazolam, midazolam, diazepam, IV sedation opioids</td><td><a href="/shop/controlled-substance-mail-back-kit/">Controlled substance kit</a>, with DEA records</td></tr>
</tbody></table></div>

${BUY_SHARPS}
<h2 id="sharps">Sharps and anesthetic carpules</h2>
<p>Anything that can puncture skin goes straight into a rigid, puncture-resistant, labeled sharps container at the chair: needles, blades, burs, endodontic files, ortho wire and broken glass. OSHA&rsquo;s Bloodborne Pathogens Standard requires containers close to where sharps are used, kept upright, and replaced before they pass the fill line.</p>
<p><strong>Anesthetic carpules:</strong> used carpules with visible blood go in the sharps container. Glass breaks into sharps, so many offices put every used carpule there to keep it simple. Unused, expired carpules are drug waste, not sharps, and go in a pharmaceutical waste kit.</p>
<p>Most dental offices keep a 1-quart or 2-gallon container in each operatory and swap it when it&rsquo;s full. See <a href="/blog/sharps-disposal-by-mail/">how sharps disposal by mail works</a>.</p>

<h2 id="bio">Biohazard and extracted teeth</h2>
<p>Regulated medical waste in a dental office is smaller than most people think. Gauze and cotton rolls are regulated only if they&rsquo;re saturated, meaning blood would drip or could be squeezed out. Lightly spotted gauze, gloves, bibs and barriers are usually regular trash under most state rules. Saturated items and tissue go in a red bag inside a lidded, labeled container.</p>
<p><strong>Extracted teeth</strong> are potentially infectious. Teeth without amalgam go in the regulated medical waste or sharps container. Teeth with amalgam fillings should not be incinerated, because burning releases mercury; send them to an amalgam recycler instead. Offices can return a tooth to the patient on request.</p>

<h2 id="amalgam">Amalgam and x-ray waste</h2>
<ul>
<li><strong>Amalgam:</strong> under EPA&rsquo;s dental amalgam rule (40 CFR Part 441), most offices that place or remove amalgam need an ISO-compliant amalgam separator, must keep it maintained, and must keep records. Separator contents, capsules, chairside trap waste and scrap go to an amalgam recycler, never the trash, the red bag or the drain.</li>
<li><strong>X-ray fixer</strong> contains silver and is usually hazardous waste. Developer, once used, often is too. Most offices are now digital; if you still have bottles, send them out through a hazardous waste or silver recovery service.</li>
<li><strong>Lead foil and old lead aprons</strong> should be recycled, not thrown away.</li>
</ul>

<h2 id="drugs">Expired drugs and oral sedation controlled substances</h2>
<p>Offices collect expired local anesthetic, antibiotics, fluoride and emergency kit drugs. Non-controlled, non-hazardous drugs go in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a> (from ${PHARMA_FROM}) for incineration. Nothing goes down the drain.</p>
<p><strong>If you sedate</strong>, you&rsquo;re a DEA registrant with controlled substances: triazolam, diazepam and midazolam (Schedule IV) for oral and IV sedation, and in some practices fentanyl (Schedule II). Expired or unused stock stays in the locked cabinet and on your log until it&rsquo;s destroyed through a DEA-registered service. It can&rsquo;t go in the pharmaceutical kit, sharps or trash.</p>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack the drugs, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, the drugs are destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction for your records.</p>
<p>More detail: <a href="/blog/how-to-dispose-of-controlled-drugs-for-dental-clinics/">controlled drug disposal for dental offices</a>.</p>

<h2 id="equipment">Old dental equipment</h2>
<p>Old chairs, delivery units, handpieces, compressors and x-ray heads aren&rsquo;t medical waste, but they need care before they leave:</p>
<ul>
<li>Clean and disinfect anything that touched patients.</li>
<li>Remove sharps, drugs and amalgam traps first, and dispose of each in its own stream.</li>
<li>X-ray heads contain oil and sometimes lead; use an equipment recycler or a dealer take-back. Many states require you to report when you remove an x-ray unit.</li>
<li>Working equipment can often be resold or donated.</li>
</ul>

<h2 id="records">Records and training</h2>
<ul>
<li>An OSHA exposure control plan, reviewed every year, and annual bloodborne pathogens training. Our <a href="/blog/osha-dental-office-checklist/">OSHA dental office checklist</a> covers the rest.</li>
<li>Certificates of Destruction for sharps, biohazard and drug waste.</li>
<li>Amalgam separator records and recycler receipts.</li>
<li>Controlled substance logs, inventories and destruction records, if you sedate.</li>
</ul>

<h2 id="choose">Mail-back vs. a hauler for dental offices</h2>
<p>Most dental offices fill a sharps container every few weeks to a few months and produce very little red-bag waste. A hauler contract with a monthly fee and a pickup schedule is built for far more volume than that. Mail-back means you pay per container, only when one is full, with no contract and a Certificate of Destruction every time. Sharps Mail-Back Kits start at ${SHARPS_FROM}, and offices that use them regularly can put them on auto-ship and save 20%.</p>
<p>Multi-location group or DSO? See <a href="/who-we-serve/dental-groups-dso/">dental groups and DSOs</a>, or <a href="/get-a-quote/?role=Dental">get a quote</a> for every location.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Dental Office Waste Disposal" }]} />
              <span className="eyebrow">Dental · Waste Guide</span>
              <h1 className="ph1">Dental Office Waste Disposal: Every Waste Stream, Explained</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>9 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "A dental office makes less regulated waste than a hospital, but more kinds of it: sharps, used carpules, bloody gauze, extracted teeth, amalgam, old x-ray chemicals, expired drugs and, if you sedate, controlled substances. Each has its own route out the door. Here&rsquo;s what goes where, what an inspector checks, and how small offices handle it without a hauler contract." }} />

              <KitCTA cat="sharps" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="sharps" place="end" />
                <div className="postcta">
                  <h3>One vendor for every dental waste stream.</h3>
                  <p>{`Sharps, biohazard, expired drugs and sedation controlled substances, all by prepaid mail-back, with no contract and a Certificate of Destruction every time.`}</p>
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

                <RelatedPosts slug="dental-office-waste-disposal" />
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
