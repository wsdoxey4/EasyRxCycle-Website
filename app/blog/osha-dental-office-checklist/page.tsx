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

const PATH = "/blog/osha-dental-office-checklist";
const TITLE = "OSHA Checklist for Dental Offices (2026)";
const DESC = "An OSHA compliance checklist for dental offices: bloodborne pathogens and exposure control, sharps and regulated waste, hazard communication, PPE, training, emergency plans and records.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "What OSHA standards apply to dental offices?",
  "a": "Mainly bloodborne pathogens, hazard communication, PPE, exit routes and fire safety, and electrical safety. Some states run their own OSHA plans with extra rules."
 },
 {
  "q": "How often must a dental office update its exposure control plan?",
  "a": "At least once a year, and whenever tasks or procedures change."
 },
 {
  "q": "How often is bloodborne pathogens training required?",
  "a": "At hire and at least once a year after that."
 },
 {
  "q": "How should a dental office dispose of sharps?",
  "a": "In a closable, puncture-resistant, labeled sharps container, replaced before it's overfilled and shipped for disposal. Mail-back kits work well for small offices."
 },
 {
  "q": "Do dental offices need a medical waste contract?",
  "a": "Not necessarily. Mail-back kits for sharps and biohazard waste cover most small offices with no contract or pickup schedule."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#bbp">Bloodborne pathogens</a></li>
<li><a href="#waste">Sharps and regulated waste</a></li>
<li><a href="#hazcom">Hazard communication</a></li>
<li><a href="#ppe">PPE and safe practices</a></li>
<li><a href="#emergency">Emergency and fire safety</a></li>
<li><a href="#records">Training and records</a></li></ol></div>
<h2 id="bbp">Bloodborne pathogens</h2>
<ul>
<li>A written <strong>exposure control plan</strong>, reviewed and updated at least once a year, including the safer sharps you considered.</li>
<li>Hepatitis B vaccination offered at no cost to employees with occupational exposure, with signed declinations on file.</li>
<li>A post-exposure plan: what to do after a needlestick, where to go, and who to tell.</li>
<li>Engineering controls such as safety syringes and sharps containers within reach of where sharps are used.</li>
</ul>
<h2 id="waste">Sharps and regulated waste</h2>
<ul>
<li>Sharps containers that are closable, puncture-resistant, leak-proof and labeled, kept upright, and replaced before they&rsquo;re overfilled.</li>
<li>Blood-soaked gauze and other regulated waste in red bags or labeled containers.</li>
<li>Containers shipped out on a schedule, with shipping records and certificates kept on file.</li>
<li>Amalgam handled under EPA&rsquo;s dental amalgam rule, and expired drugs and anesthetic cartridges kept out of the trash.</li>
</ul>
<p>Mail-back keeps a small office compliant without a route contract: <a href="/shop/sharps-mail-back-kit/">sharps kits</a> from ${SHARPS_FROM}, <a href="/shop/biohazard-mail-back-kit/">biohazard kits</a> from ${BIO_FROM}.</p>
${BUY_SHARPS}
<h2 id="hazcom">Hazard communication</h2>
<ul>
<li>A written hazard communication program and a list of the hazardous chemicals in the office.</li>
<li>A safety data sheet for every product on the list, accessible to staff.</li>
<li>Labels on secondary containers, and training when a new chemical is introduced.</li>
</ul>
<h2 id="ppe">PPE and safe practices</h2>
<ul>
<li>Gloves, masks, eye protection and gowns provided at no cost, in the right sizes.</li>
<li>Eyewash stations where chemicals can splash, and hand-washing facilities.</li>
<li>No eating, drinking or food storage where blood or saliva may be present.</li>
</ul>
<h2 id="emergency">Emergency and fire safety</h2>
<ul>
<li>Clear, marked exit routes and fire extinguishers that are inspected and that staff know how to use.</li>
<li>An emergency action plan (written if you have more than 10 employees).</li>
<li>Electrical safety: no daisy-chained power strips or damaged cords.</li>
</ul>
<h2 id="records">Training and records</h2>
<ul>
<li>Bloodborne pathogens training at hire and every year, with dates, content and attendees recorded.</li>
<li>Hepatitis B vaccination records and exposure incident records kept confidential.</li>
<li>Injury and illness records if your office is required to keep them, including a sharps injury log.</li>
<li>Posting of the OSHA &ldquo;Job Safety and Health&rdquo; poster.</li>
</ul>
<p>Need training? Our <a href="/resources/bloodborne-training/">bloodborne pathogens training</a> covers the annual requirement.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "OSHA Dental Office Checklist" }]} />
              <span className="eyebrow">Dental Compliance</span>
              <h1 className="ph1">OSHA Checklist for Dental Offices</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Most OSHA findings in dental offices come from a short list: an exposure control plan nobody updated, overfilled sharps containers, missing training records and safety data sheets that don&rsquo;t match what&rsquo;s on the shelf. Use this checklist to catch them first." }} />

              <KitCTA cat="sharps" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="sharps" place="end" />
                <div className="postcta">
                  <h3>Sharps and biohazard without a contract.</h3>
                  <p>{`Sharps kits from ${SHARPS_FROM}, biohazard from ${BIO_FROM}. Prepaid both ways, Certificate of Destruction on every order.`}</p>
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

                <RelatedPosts slug="osha-dental-office-checklist" />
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
