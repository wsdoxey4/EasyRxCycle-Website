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

const PATH = "/blog/workplace-sharps-and-medication-disposal";
const TITLE = "Sharps and Medication Disposal for Workplace First Aid and On-Site Clinics";
const DESC = "How plants, warehouses, offices and on-site employer clinics should handle used needles, epinephrine auto-injectors, blood-soaked first aid waste and expired first aid medications, with OSHA basics and mail-back options.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Can a workplace throw used needles in the trash?",
  "a": "No. Used needles and auto-injectors go in a closable, puncture-resistant, labeled sharps container, which is then shipped for disposal."
 },
 {
  "q": "Does OSHA require sharps containers at work?",
  "a": "If employees are expected to give first aid or handle sharps, OSHA's bloodborne pathogens standard generally requires proper sharps containers and handling of contaminated waste."
 },
 {
  "q": "How do we dispose of expired first aid kit medications?",
  "a": "Collect them in a pharmaceutical waste mail-back kit and ship them for destruction. Don't put them in the trash or down the drain."
 },
 {
  "q": "Do we need a medical waste pickup contract?",
  "a": "Not for low volume. Mail-back kits cover sharps, biohazard and expired medications with no contract or pickup schedule."
 },
 {
  "q": "Can you handle many sites?",
  "a": "Yes. We set up multi-site programs with kits shipped to each location and one invoice."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#who">Who this applies to</a></li>
<li><a href="#sharps">Sharps and auto-injectors</a></li>
<li><a href="#bio">Blood and first aid waste</a></li>
<li><a href="#meds">Expired first aid medications</a></li>
<li><a href="#program">Setting up a simple program</a></li></ol></div>
<h2 id="who">Who this applies to</h2>
<ul>
<li>Manufacturing plants, warehouses and distribution centers with a first aid room or plant nurse.</li>
<li>On-site and near-site employer clinics and occupational health offices.</li>
<li>Offices, schools and facilities where employees bring needles to work (insulin, GLP-1 pens, allergy shots).</li>
<li>Safety and EHS teams responsible for first aid kits across several sites.</li>
</ul>
<p>If employees are expected to give first aid, OSHA&rsquo;s bloodborne pathogens standard generally applies to them, and that standard sets the basic rules for sharps and contaminated waste.</p>
<h2 id="sharps">Sharps and auto-injectors</h2>
<ul>
<li>Used needles, lancets and auto-injectors go straight into a closable, puncture-resistant, leak-proof, labeled sharps container. Never the trash.</li>
<li>Keep the container close to where sharps are used, upright, and don&rsquo;t overfill it.</li>
<li>Replace it on a schedule, and ship full containers out instead of letting them sit.</li>
</ul>
<p>A <a href="/shop/sharps-mail-back-kit/">sharps mail-back kit</a> (from ${SHARPS_FROM}) includes the container and a prepaid return label, so a site with a handful of sharps a year doesn&rsquo;t need a pickup route.</p>
${BUY_SHARPS}
<h2 id="bio">Blood and first aid waste</h2>
<p>Items soaked or caked with blood (heavy gauze, dressings, contaminated PPE) are regulated medical waste and go in a red biohazard bag. A <a href="/shop/biohazard-mail-back-kit/">biohazard mail-back kit</a> starts at ${BIO_FROM}. Lightly soiled bandages that won&rsquo;t release blood are usually treated as ordinary trash, but check your state rules.</p>
<h2 id="meds">Expired first aid medications</h2>
<p>First aid cabinets collect expired pain relievers, antacids, allergy tablets and burn creams. They shouldn&rsquo;t go in the trash or down the drain at a business. Collect them in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a> (from ${PHARMA_FROM}) and ship them for destruction when you restock.</p>
<p>On-site clinics that stock prescription or controlled medications need more: <a href="/our-solutions/controlled-substance-destruction/">controlled substance destruction</a> through a DEA-registered company, with the DEA paperwork handled for you.</p>
<h2 id="program">Setting up a simple program</h2>
<ol>
<li>List every site with a first aid station, nurse or on-site clinic.</li>
<li>Put a sharps container and a biohazard bag at each one, and name who is responsible for it.</li>
<li>Check first aid kit expiration dates when you restock, and pull expired items into the pharmaceutical kit.</li>
<li>Ship full containers back, and keep the Certificate of Destruction with your safety records.</li>
<li>Train first aid responders on where everything goes as part of their bloodborne pathogens training.</li>
</ol>
<p>Running this across many sites? <a href="/get-a-quote/">Request a quote</a> for a multi-site program with one invoice.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Workplace Sharps & Medication Disposal" }]} />
              <span className="eyebrow">Workplace Safety</span>
              <h1 className="ph1">Sharps and Medication Disposal for Workplace First Aid and On-Site Clinics</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>5 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Plants, warehouses, distribution centers and offices end up with medical waste even though they aren&rsquo;t medical businesses: used needles from the nurse&rsquo;s station, an auto-injector after an allergic reaction, bloody gauze from a first aid call, and expired medications in the first aid cabinet. Here&rsquo;s how to handle each without a medical waste contract." }} />

              <KitCTA cat="sharps" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="sharps" place="end" />
                <div className="postcta">
                  <h3>Medical waste without a medical waste contract.</h3>
                  <p>{`Sharps kits from ${SHARPS_FROM}, biohazard from ${BIO_FROM}, expired medications from ${PHARMA_FROM}. Prepaid both ways, Certificate of Destruction on every order.`}</p>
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

                <RelatedPosts slug="workplace-sharps-and-medication-disposal" />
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
