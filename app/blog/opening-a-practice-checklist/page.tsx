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

const PATH = "/blog/opening-a-practice-checklist";
const TITLE = "Opening a Practice Checklist: DEA, OSHA and Medical Waste Setup (2026)";
const DESC = "A compliance checklist for opening a medical, dental, veterinary, med spa or tattoo practice: DEA and state controlled substance registration, OSHA bloodborne pathogens, sharps, biohazard, pharmaceutical and hazardous waste setup, and the records to start on day one.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "What do I need to open a medical practice from a compliance standpoint?",
  "a": "A state license for the location, a state controlled substance registration where required, a DEA registration for the address if you will handle controlled substances, an OSHA exposure control plan with staff training, and a disposal program for every waste stream you generate: sharps, biohazard, pharmaceutical, hazardous pharmaceutical and controlled substances."
 },
 {
  "q": "Do I need a new DEA registration for a new office?",
  "a": "Yes, if you will store, administer or dispense controlled substances there. A DEA registration covers one location, and a move to a new state always needs a new registration."
 },
 {
  "q": "When should I apply for a DEA registration for a new practice?",
  "a": "As soon as your state license and the practice address are final, ideally 60 to 90 days before opening. In states with their own controlled substance registration, get that first."
 },
 {
  "q": "Does a new practice need a medical waste contract?",
  "a": "No. Low and medium-volume practices can use mail-back kits with no contract or monthly minimum, paying per container. A hauler makes sense later if volume grows."
 },
 {
  "q": "What waste streams does a small medical office generate?",
  "a": "Usually sharps, biohazard, non-hazardous pharmaceutical waste and, if you stock them, controlled substances. Some offices also generate RCRA hazardous pharmaceutical waste and trace chemo waste. Each needs its own container."
 },
 {
  "q": "Do I need an initial controlled substance inventory?",
  "a": "Yes. DEA requires an inventory of all controlled substances on hand on the date you first engage in controlled substance activity. If you have none yet, record a zero inventory. That date starts your biennial inventory cycle."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#timeline">The order to do it in</a></li>
<li><a href="#controlled">Controlled substances</a></li>
<li><a href="#osha">OSHA bloodborne pathogens</a></li>
<li><a href="#waste">Set up every waste stream</a></li>
<li><a href="#byType">What changes by practice type</a></li>
<li><a href="#records">Records to start on day one</a></li>
<li><a href="#checklist">The one-page checklist</a></li></ol></div>
<h2 id="timeline">The order to do it in</h2>
<ol>
<li><strong>60 to 90 days out:</strong> state professional license for the new location, then the state controlled substance registration (in states that require one), then the DEA registration for that address.</li>
<li><strong>30 to 60 days out:</strong> write the OSHA exposure control plan, choose your waste programs, order containers, and set up the controlled substance safe and logs.</li>
<li><strong>The week you open:</strong> train staff, take your initial controlled substance inventory, post required notices, and put containers in every room that needs one.</li>
</ol>
<p>The DEA registration takes the longest and depends on the state license and address being final, so start it first.</p>

<h2 id="controlled">Controlled substances</h2>
<ul>
<li><strong>State registration first.</strong> Many states require their own controlled substance registration before DEA will register you.</li>
<li><strong>DEA registration for this address.</strong> A DEA registration covers one location. A new office in a new state means a new registration. A practitioner&rsquo;s registration for prescribing at one address doesn&rsquo;t cover storing stock at another.</li>
<li><strong>Secure storage.</strong> A securely locked, substantially constructed cabinet or safe, with access limited to as few people as possible.</li>
<li><strong>Ordering.</strong> Set up CSOS or order DEA Form 222s for Schedule II, and keep invoices for Schedules III to V.</li>
<li><strong>Initial inventory.</strong> Take an inventory of all controlled substances on hand the day you first stock them (zero counts as an inventory). That starts your <a href="/blog/dea-biennial-inventory-form/">biennial inventory</a> cycle.</li>
<li><strong>Logs.</strong> Start a dispensing or administration log for every controlled drug. Our free <a href="/blog/controlled-substance-log-template/">controlled substance log template</a> works for most practices.</li>
<li><strong>A destruction plan.</strong> Expired and unwanted controlled stock goes to a reverse distributor. Know where yours will go before you have any. With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), we handle all of the DEA paperwork.</li>
</ul>

<h2 id="osha">OSHA bloodborne pathogens</h2>
<p>If anyone on staff can reasonably be exposed to blood or other potentially infectious materials, OSHA&rsquo;s Bloodborne Pathogens Standard applies from day one:</p>
<ul>
<li>A written <strong>exposure control plan</strong>, reviewed every year.</li>
<li><strong>Training</strong> at hire and every year after.</li>
<li><strong>Hepatitis B vaccination</strong> offered at no cost to exposed staff.</li>
<li><strong>Safer sharps devices</strong> evaluated and used where available, with frontline staff input documented.</li>
<li><strong>Sharps containers</strong> at the point of use: closable, puncture-resistant, leakproof, labeled, upright and within reach.</li>
<li>A <strong>sharps injury log</strong> if you have more than 10 employees.</li>
</ul>
<p>See <a href="/blog/osha-medical-waste-requirements/">OSHA medical waste requirements</a> for detail, and our <a href="/blog/osha-dental-office-checklist/">OSHA dental office checklist</a> for dental practices.</p>

${BUY_SHARPS}
<h2 id="waste">Set up every waste stream</h2>
<p>Most new practices think about sharps and forget the rest. Each stream has its own container and its own rules, and mixing them is how small offices end up with violations:</p>
<div style="overflow-x:auto"><table>
<thead><tr><th>Stream</th><th>What it is</th><th>What you need</th></tr></thead>
<tbody>
<tr><td><strong>Sharps</strong></td><td>Needles, syringes, lancets, blades</td><td>Sharps containers in each room; <a href="/shop/sharps-mail-back-kit/">mail-back</a> or a hauler</td></tr>
<tr><td><strong>Biohazard</strong></td><td>Blood-soaked gauze, saturated PPE, cultures</td><td>Red bags in a labeled, lidded container; <a href="/shop/biohazard-mail-back-kit/">mail-back</a> or a hauler</td></tr>
<tr><td><strong>Pharmaceutical (non-hazardous)</strong></td><td>Expired and unused non-controlled drugs, samples</td><td>A <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a>; never the drain or trash</td></tr>
<tr><td><strong>Hazardous pharmaceuticals (RCRA)</strong></td><td>Listed or characteristic drugs, such as some chemo agents, nicotine, warfarin and many aerosols</td><td>Subpart P rules; a <a href="/blog/epa-subpart-p-explained/">hazardous waste pharmaceutical</a> container</td></tr>
<tr><td><strong>Controlled substances</strong></td><td>Expired or unwanted Schedule II to V stock</td><td>Destruction through a reverse distributor, with DEA records</td></tr>
<tr><td><strong>Trace chemo</strong></td><td>Empty vials, tubing and PPE from chemo</td><td>Yellow trace chemo containers</td></tr>
</tbody></table></div>
<p>For a new practice with uncertain volume, mail-back is usually the right start: no contract, no monthly minimum, and you can move to a hauler later if volume justifies it. Kits start at ${SHARPS_FROM} for sharps and ${PHARMA_FROM} for pharmaceutical waste.</p>

<h2 id="byType">What changes by practice type</h2>
<ul>
<li><strong>Medical and urgent care:</strong> all streams above; vaccines add sharps volume and expired-vaccine pharmaceutical waste.</li>
<li><strong>Dental:</strong> add amalgam separators and amalgam waste, lead aprons and x-ray waste. Controlled substances only if you stock them.</li>
<li><strong>Veterinary:</strong> controlled substances almost always (euthanasia solution, ketamine, opioids), plus sharps, pathological waste and expired medications. Many state vet boards add their own controlled substance rules.</li>
<li><strong>Med spa, IV hydration and weight loss clinics:</strong> heavy sharps volume, compounded and injectable drugs, often testosterone and other Schedule III drugs, and a medical director whose DEA registration has to cover the location.</li>
<li><strong>Tattoo and body art:</strong> sharps and biohazard under state or county body art rules, with records the inspector will ask to see.</li>
</ul>

<h2 id="records">Records to start on day one</h2>
<ul>
<li>DEA and state registrations, filed where an inspector can see them.</li>
<li>Initial controlled substance inventory, ordering records and logs.</li>
<li>OSHA exposure control plan, training records and hepatitis B vaccination records.</li>
<li>Waste shipping papers, manifests and Certificates of Destruction, kept for at least three years (longer in some states).</li>
</ul>

<h2 id="checklist">The one-page checklist</h2>
<ul>
<li>&#9744; State license for the new location</li>
<li>&#9744; State controlled substance registration (if your state requires one)</li>
<li>&#9744; DEA registration for this address</li>
<li>&#9744; Safe or locked cabinet for controlled substances</li>
<li>&#9744; CSOS or DEA Form 222s for Schedule II ordering</li>
<li>&#9744; Initial controlled substance inventory and logs</li>
<li>&#9744; OSHA exposure control plan and staff training</li>
<li>&#9744; Sharps containers in every room where sharps are used</li>
<li>&#9744; Biohazard container and red bags</li>
<li>&#9744; Pharmaceutical waste container</li>
<li>&#9744; Hazardous pharmaceutical (RCRA) plan, if you stock any hazardous drugs</li>
<li>&#9744; A destruction plan for expired controlled substances</li>
<li>&#9744; A place to keep every waste record and certificate</li>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Opening a Practice Checklist" }]} />
              <span className="eyebrow">Compliance · Checklist</span>
              <h1 className="ph1">Opening a Practice Checklist: DEA, OSHA and Medical Waste Setup</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>9 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Licensing, leases and payers get the attention when you open a practice. Then the first patient needs an injection and nobody ordered a sharps container. This checklist covers the regulatory setup that&rsquo;s easy to miss: DEA and state controlled substance registration, OSHA, every waste stream you&rsquo;ll generate, and the records to start on day one." }} />

              <KitCTA cat="sharps" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="sharps" place="end" />
                <div className="postcta">
                  <h3>Set up your waste programs before day one</h3>
                  <p>{`Sharps, biohazard, pharmaceutical and controlled substance mail-back kits, with no contract and a Certificate of Destruction on every return.`}</p>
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

                <RelatedPosts slug="opening-a-practice-checklist" />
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
