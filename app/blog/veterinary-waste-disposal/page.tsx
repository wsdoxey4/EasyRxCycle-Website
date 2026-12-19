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

const PATH = "/blog/veterinary-waste-disposal";
const TITLE = "Veterinary Waste Disposal: A Complete Guide for Vet Clinics (2026)";
const DESC = "How veterinary clinics dispose of every waste stream: controlled substances and euthanasia solution, sharps, biohazard, expired medications, hazardous drugs, chemo, carcasses and x-ray waste. The rules, the containers, the records, and mail-back vs. pickup.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How do veterinary clinics dispose of medical waste?",
  "a": "By stream. Sharps go in sharps containers, regulated biohazard waste in red bags, expired non-controlled drugs in a pharmaceutical waste container, controlled substances to a reverse distributor or DEA-registered destruction service, chemo and hazardous drugs to their own containers, and carcasses to cremation, rendering or burial. Each stream needs a disposal route and records."
 },
 {
  "q": "How do vets dispose of expired euthanasia solution?",
  "a": "Expired or unwanted euthanasia solution is a Schedule II controlled substance and must go to a reverse distributor or DEA-registered destruction service, with the transfer recorded. With our Controlled Substance Mail-Back Kit, we handle all of the DEA paperwork and send a Certificate of Destruction."
 },
 {
  "q": "Can controlled drugs go in a sharps container at a vet clinic?",
  "a": "No. Expired and unwanted controlled substances are inventory and must be destroyed through a DEA-compliant route. A residual dose left in a syringe after administration is recorded as waste on the log with a witness."
 },
 {
  "q": "Is veterinary waste regulated medical waste?",
  "a": "Some of it. Used sharps, cultures, blood-saturated materials and waste from animals with zoonotic diseases are usually regulated medical waste under state rules. Ordinary bandages and bedding usually are not. Check your state's definition."
 },
 {
  "q": "Do vet clinics need a medical waste contract?",
  "a": "Not necessarily. Most companion animal clinics generate small amounts of each stream and can use mail-back kits with no contract, shipping each container when it's full."
 },
 {
  "q": "What records does a veterinary clinic need for controlled substances?",
  "a": "Running logs for each drug, receiving records, a biennial inventory, theft or loss reports, and records of every transfer for destruction, kept for at least two years. Many state veterinary boards add their own requirements."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#streams">Veterinary waste streams at a glance</a></li>
<li><a href="#controlled">Controlled substances and euthanasia solution</a></li>
<li><a href="#sharps">Sharps</a></li>
<li><a href="#biohazard">Biohazard and infectious waste</a></li>
<li><a href="#pharma">Expired and unused medications</a></li>
<li><a href="#hazardous">Hazardous and chemo drugs</a></li>
<li><a href="#other">Carcasses, x-ray and other waste</a></li>
<li><a href="#records">Records inspectors ask for</a></li>
<li><a href="#choose">Mail-back vs. pickup for vet clinics</a></li></ol></div>
<h2 id="streams">Veterinary waste streams at a glance</h2>
<div style="overflow-x:auto"><table>
<thead><tr><th>Stream</th><th>Examples</th><th>Route</th></tr></thead>
<tbody>
<tr><td><strong>Controlled substances</strong></td><td>Expired euthanasia solution, ketamine, opioids, benzodiazepines, Telazol</td><td>Reverse distributor or DEA-registered destruction, with DEA records</td></tr>
<tr><td><strong>Sharps</strong></td><td>Needles, syringes, scalpel blades, catheters</td><td>Sharps containers, then <a href="/shop/sharps-mail-back-kit/">mail-back</a> or a hauler</td></tr>
<tr><td><strong>Biohazard</strong></td><td>Blood-soaked materials, cultures, infectious waste</td><td>Red bags, then <a href="/shop/biohazard-mail-back-kit/">mail-back</a> or a hauler</td></tr>
<tr><td><strong>Pharmaceutical</strong></td><td>Expired antibiotics, NSAIDs, flea and tick products, vaccines</td><td><a href="/shop/pharmaceutical-waste-mail-back-kit/">Pharmaceutical waste kit</a></td></tr>
<tr><td><strong>Hazardous (RCRA) and chemo</strong></td><td>Some chemo drugs, certain hormones and other listed drugs</td><td>Hazardous waste pharmaceutical or trace chemo container</td></tr>
<tr><td><strong>Carcasses and tissue</strong></td><td>Euthanized animals, surgical tissue</td><td>Cremation, rendering or burial per state rules</td></tr>
<tr><td><strong>Imaging and other</strong></td><td>Fixer, developer, lead aprons, amalgam (in some practices)</td><td>Hazardous waste or recycling</td></tr>
</tbody></table></div>

${BUY_CTL}
<h2 id="controlled">Controlled substances and euthanasia solution</h2>
<p>This is the stream that gets clinics in trouble. Nearly every practice stocks Schedule II to V drugs: euthanasia solution (pentobarbital is Schedule II), ketamine (III), butorphanol, buprenorphine, hydromorphone, diazepam and others.</p>
<ul>
<li><strong>Logs:</strong> every bottle needs a running log showing each dose by patient and client, and a balance that matches the safe. Use our free <a href="/blog/controlled-substance-log-template/">controlled substance log template</a>.</li>
<li><strong>Residual doses:</strong> drug left in a syringe after a dose is recorded as waste on the log, with a witness. It isn&rsquo;t inventory.</li>
<li><strong>Expired, unused and unwanted stock</strong> is inventory, and it has to go to a reverse distributor or DEA-registered destruction service. It can&rsquo;t go in sharps, biohazard or pharmaceutical waste, the trash or the drain.</li>
<li><strong>Biennial inventory</strong> of everything on hand every two years. See our <a href="/blog/dea-biennial-inventory-form/">biennial inventory form</a>.</li>
<li><strong>Losses:</strong> report theft or significant loss to DEA within one business day of discovery, then file <a href="/blog/dea-form-106/">DEA Form 106</a>.</li>
<li><strong>State rules:</strong> many state veterinary boards add their own log, storage and inspection requirements.</li>
</ul>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack expired and unwanted controlled drugs, ship them back prepaid, and <strong>we handle all of the DEA paperwork</strong>. You get a Certificate of Destruction for your records. More detail: <a href="/blog/how-to-dispose-of-controlled-drugs-for-veterinary-clinic/">how to dispose of controlled drugs at a veterinary clinic</a>.</p>

<h2 id="sharps">Sharps</h2>
<p>Needles, syringes, scalpel blades, IV catheters and suture needles go straight into a rigid, puncture-resistant, labeled sharps container at the point of use: exam rooms, treatment, surgery and any mobile or farm-call vehicle. OSHA&rsquo;s Bloodborne Pathogens Standard applies to veterinary staff exposed to human blood, and most state medical waste rules treat used veterinary sharps as regulated waste regardless.</p>
<p>A syringe that still holds a controlled drug isn&rsquo;t ordinary sharps waste. Record the residual dose on the log first.</p>
<p>Sharps Mail-Back Kits start at ${SHARPS_FROM}. Most clinics keep a 1-quart or 2-gallon container in each room. See <a href="/blog/sharps-disposal-by-mail/">how sharps disposal by mail works</a>.</p>

<h2 id="biohazard">Biohazard and infectious waste</h2>
<p>What counts as regulated medical waste from animals varies by state. Generally it includes cultures and stocks, blood and items saturated with blood, and waste from animals with diseases transmissible to people (zoonoses) such as rabies suspects. Ordinary bandages and soiled bedding are usually regular trash. Keep regulated waste in red bags in a lidded, labeled container, and don&rsquo;t put sharps, drugs or carcasses in it.</p>

<h2 id="pharma">Expired and unused medications</h2>
<p>Clinics accumulate expired antibiotics, NSAIDs, steroids, vaccines, compounded medications, flea and tick products and returned client medications. Non-controlled, non-hazardous drugs go in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a> (from ${PHARMA_FROM}) for incineration. EPA&rsquo;s sewer ban means no hazardous waste pharmaceuticals down the drain, and flushing anything is a bad habit to train out of staff.</p>

<h2 id="hazardous">Hazardous and chemo drugs</h2>
<p>Veterinary oncology and some everyday drugs create hazardous waste. Chemotherapy agents, and anything they touched, need special handling: trace chemo waste (empty vials, IV sets, gloves and gowns) goes in yellow <a href="/shop/trace-chemo-mail-back-kit/">trace chemo containers</a>, while bulk chemo and other RCRA hazardous drugs are hazardous waste under <a href="/blog/epa-subpart-p-explained/">EPA Subpart P</a>. Excreta from patients on chemo can also be hazardous to staff for a period after treatment.</p>

<h2 id="other">Carcasses, x-ray and other waste</h2>
<ul>
<li><strong>Carcasses and tissue</strong> go to a pet cremation service, rendering or burial according to state and local rules. Animals euthanized with pentobarbital must never be left where wildlife or other animals can scavenge them; the drug can kill animals that eat the remains.</li>
<li><strong>X-ray fixer</strong> contains silver and is usually hazardous waste; most clinics now use digital imaging. Old lead aprons and lead foil should be recycled, not trashed.</li>
<li><strong>Dental amalgam</strong>, in practices that still use it, has its own rules.</li>
</ul>

<h2 id="records">Records inspectors ask for</h2>
<ul>
<li>Controlled substance logs, receiving records (Form 222s and invoices), biennial inventory and any Form 106 reports.</li>
<li>Certificates of Destruction for controlled substances and other drugs sent for destruction.</li>
<li>Medical waste shipping papers or manifests, and certificates for sharps and biohazard.</li>
<li>OSHA exposure control plan and training records.</li>
</ul>
<p>Keep DEA records at least two years, and waste records as long as your state requires (often three years). See the <a href="/blog/dea-inspection-checklist/">DEA inspection checklist</a> for what a diversion investigator reviews.</p>

<h2 id="choose">Mail-back vs. pickup for vet clinics</h2>
<p>Most companion animal clinics generate small, steady amounts of each stream. A hauler contract built for a hospital means monthly minimums and pickups for containers that aren&rsquo;t full. Mail-back lets you buy a kit for each stream and ship it when it&rsquo;s full, with no contract. Large specialty and emergency hospitals with high volume may still want scheduled pickup for sharps and biohazard, and mail-back for controlled substances and pharmaceuticals. We have served veterinary practices since 2018. See our <a href="/who-we-serve/veterinary/">veterinary waste disposal service</a> or <a href="/get-a-quote/">get a quote</a> for a multi-location group.</p>
<p>Want this as a printable handout for your team? Download the free <a href="/resources/veterinary-waste-disposal-guide/">Veterinary Practice&rsquo;s Guide to Compliant Waste Disposal (PDF)</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Veterinary Waste Disposal" }]} />
              <span className="eyebrow">Veterinary · Waste Guide</span>
              <h1 className="ph1">Veterinary Waste Disposal: A Complete Guide for Vet Clinics</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>10 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "A veterinary clinic generates more kinds of regulated waste than most human medical offices: controlled substances, sharps, biohazard, expired drugs, hazardous and chemo drugs, carcasses and imaging waste. Each has its own rules and its own route out the door. Here&rsquo;s how to handle every stream, what inspectors look for, and when mail-back beats a hauler." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>One supplier for every vet waste stream</h3>
                  <p>{`Controlled substance, sharps, biohazard, pharmaceutical and trace chemo mail-back kits. No contract, and a Certificate of Destruction on every return.`}</p>
                  <div className="b">
                    <a className="btn btn-primary" href="/get-a-quote/">Get a same-day quote <span className="ar">→</span></a>
                    <a className="btn btn-outline-w" href="/shop/">Shop all kits</a>
                  </div>
                </div>

                <p className="post-related"><strong>Related guide:</strong> <a href="/blog/veterinary-reverse-distributor/">Veterinary reverse distributor</a></p>

                <div className="postfaq">
                  <h2>Frequently asked questions</h2>
                  <div className="faq" style={{ marginTop: "18px" }}>
                    {faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
                  </div>
                </div>

                <p style={{ fontSize: "14px", color: "var(--slate)" }}>This guide is general information, not legal advice. DEA, OSHA and state rules change; check the current rules for your situation.</p>

                <RelatedPosts slug="veterinary-waste-disposal" />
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
