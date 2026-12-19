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

const PATH = "/blog/fire-department-sheriff-controlled-substance-disposal";
const TITLE = "Controlled Substance Disposal for Fire Departments, EMS and Sheriff's Offices";
const DESC = "How fire departments, EMS agencies, sheriff&rsquo;s offices and other public agencies dispose of expired fentanyl, morphine, midazolam and ketamine, jail medical stock and other controlled substances, with purchasing and records that fit government buyers.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How do fire departments dispose of expired fentanyl and morphine?",
  "a": "Keep expired vials in the station safe and on the log, then send them to a DEA-registered reverse distributor or destruction service. With our mail-back kit, we handle all of the DEA paperwork and send a Certificate of Destruction."
 },
 {
  "q": "Can an EMS agency return expired drugs to the hospital?",
  "a": "If the agency restocks through a hospital arrangement, expired drugs may go back through that hospital. Agencies with their own DEA registration need their own disposal route."
 },
 {
  "q": "How do sheriff&rsquo;s offices dispose of medication drop box contents?",
  "a": "Drop boxes in law enforcement lobbies are collection receptacles, and DEA leaves destruction to the agency&rsquo;s procedures. Many agencies use incineration through a mail-back program for the documentation."
 },
 {
  "q": "Can government agencies pay by purchase order?",
  "a": "Yes. We take purchase orders, invoice with net terms and provide a W-9 and tax-exemption handling."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#ems">EMS and fire department controlled substances</a></li>
<li><a href="#dispose">How agencies dispose of expired stock</a></li>
<li><a href="#sheriff">Sheriff&rsquo;s offices and law enforcement</a></li>
<li><a href="#buying">Purchasing for public agencies</a></li>
<li><a href="#records">Records auditors and DEA look for</a></li></ol></div>
<h2 id="ems">EMS and fire department controlled substances</h2>
<p>Since the Protecting Patient Access to Emergency Medications Act of 2017, EMS agencies can hold their own DEA registration and keep controlled substances at registered locations and on units under standing orders. Common stock includes fentanyl and morphine (Schedule II), ketamine (III), and midazolam and diazepam (IV). Every vial needs to be tracked from the station safe to the unit to the patient, and expired stock has to leave through a DEA-compliant route.</p>
<p>Agencies on a hospital restocking arrangement may return expired drugs through the hospital pharmacy. Agencies that hold their own registration and buy their own stock need their own disposal route.</p>

${BUY_CTL}
<h2 id="dispose">How agencies dispose of expired stock</h2>
<ul>
<li>Pull expired vials from units and stations on a set schedule, and quarantine them in the station safe, still on the log.</li>
<li>Don&rsquo;t mix expired inventory with field wastage, which is witnessed and logged at the time of the call.</li>
<li>Collect expired stock from all stations to the registered location and send it out together.</li>
</ul>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack the drugs, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, the drugs are destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction for your records.</p>
<p>No minimum and no pickup to schedule, which suits volunteer and rural departments as well as large agencies. More detail: <a href="/blog/how-to-dispose-of-controlled-drugs-for-ambulance-services/">controlled drug disposal for ambulance services</a>.</p>

<h2 id="sheriff">Sheriff&rsquo;s offices and law enforcement</h2>
<ul>
<li><strong>Jail and detention medical units</strong> that stock medications under a practitioner&rsquo;s or the facility&rsquo;s registration dispose of expired controlled stock the same way any registrant does. See <a href="/who-we-serve/correctional/">correctional facilities</a>.</li>
<li><strong>Medication drop boxes in station lobbies</strong> are law enforcement collection receptacles. DEA leaves the destruction of their contents to the agency&rsquo;s own procedures, and many agencies choose incineration through a mail-back program for the documentation. Talk to us about volume.</li>
<li><strong>Tactical medics and K-9 units</strong> that carry medications follow the rules of whichever registration their drugs are under.</li>
</ul>

<h2 id="buying">Purchasing for public agencies</h2>
<ul>
<li>Purchase orders and invoicing with net terms.</li>
<li>A W-9, capability statement and tax-exemption handling on request. See <a href="/government/">government purchasing</a> and <a href="/tax-exempt/">tax-exempt orders</a>.</li>
<li>Kits sized to each station, or one order shipped to a central location.</li>
<li>Fixed kit pricing that fits small-purchase thresholds.</li>
</ul>

<h2 id="records">Records auditors and DEA look for</h2>
<ul>
<li>Logs that follow every vial from receipt to administration, wastage or destruction.</li>
<li>Witnessed wastage records from calls.</li>
<li>A biennial inventory for each registered location.</li>
<li>Certificates of Destruction for every shipment.</li>
<li>Theft or loss reports on <a href="/blog/dea-form-106/">DEA Form 106</a>.</li>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Fire, EMS & Sheriff Disposal" }]} />
              <span className="eyebrow">Government · Public Safety</span>
              <h1 className="ph1">Controlled Substance Disposal for Fire Departments, EMS and Sheriff&rsquo;s Offices</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>7 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Fire departments and EMS agencies carry fentanyl, morphine, midazolam and ketamine on every unit, and they expire on a schedule. Sheriff&rsquo;s offices run jail medical units and handle collected drugs. Public agencies also have to buy through purchase orders and keep records an auditor can follow. Here&rsquo;s how agencies dispose of controlled substances, and how mail-back fits government purchasing." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Built for public safety agencies.</h3>
                  <p>{`Controlled substance mail-back kits with purchase orders, invoicing and a Certificate of Destruction for every shipment. We handle all of the DEA paperwork.`}</p>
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

                <RelatedPosts slug="fire-department-sheriff-controlled-substance-disposal" />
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
