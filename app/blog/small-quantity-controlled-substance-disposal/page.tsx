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

const PATH = "/blog/small-quantity-controlled-substance-disposal";
const TITLE = "Disposing of a Small Amount of Controlled Substances (No Pickup Minimum)";
const DESC = "How a small clinic, solo practice or low-volume registrant disposes of a few vials or bottles of controlled substances: why the rules are the same at any quantity, why pickup services often won&rsquo;t come, and how to send a small amount by mail.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Is there a minimum to dispose of controlled substances by mail?",
  "a": "Not with us. You can send one vial or a full box in a Controlled Substance Mail-Back Kit."
 },
 {
  "q": "Can I throw away a small amount of expired controlled substances?",
  "a": "No. Registrants have to send controlled substances for DEA-compliant destruction at any quantity, with records."
 },
 {
  "q": "Can a clinic use a pharmacy take-back kiosk for its expired controlled drugs?",
  "a": "No. Take-back kiosks are for patients&rsquo; household medications, not a registrant&rsquo;s inventory."
 },
 {
  "q": "Who handles the DEA forms for a small disposal?",
  "a": "We handle all of the DEA paperwork and send you a Certificate of Destruction."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#same">The rules are the same at any quantity</a></li>
<li><a href="#why">Why pickup services pass on small amounts</a></li>
<li><a href="#how">How to send a small amount</a></li>
<li><a href="#who">Who this fits</a></li>
<li><a href="#tips">Tips for low-volume registrants</a></li></ol></div>
<h2 id="same">The rules are the same at any quantity</h2>
<p>One expired vial of fentanyl carries the same obligations as a full safe: keep it locked and on the log, include it in your inventory, and send it for DEA-compliant destruction with records. There&rsquo;s no small-quantity exemption that lets a registrant throw it away, flush it or drop it in a take-back kiosk. Those kiosks are for patients, not for practice inventory.</p>

<h2 id="why">Why pickup services pass on small amounts</h2>
<p>A pickup reverse distributor sends a person to your building. For a few bottles, that trip costs more than the job is worth, so many set minimums, charge trip fees, batch small accounts into infrequent routes, or don&rsquo;t serve them at all. Small practices end up holding expired stock for months, which is its own compliance risk.</p>

${BUY_CTL}
<h2 id="how">How to send a small amount</h2>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack the drugs, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, the drugs are destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction for your records.</p>
<p>There&rsquo;s no minimum. One vial, a few bottles or a full safe all go the same way. Order online, pack, ship and keep the certificate. See <a href="/blog/reverse-distributor-vs-mail-back/">reverse distributor pickup vs. mail-back</a> for the full comparison.</p>

<h2 id="who">Who this fits</h2>
<ul>
<li>Solo and small physician, dental and podiatry offices.</li>
<li>Vet clinics with a few bottles of expired euthanasia solution or ketamine. See <a href="/blog/veterinary-reverse-distributor/">veterinary reverse distributor</a>.</li>
<li>Med spas, IV hydration, ketamine and TRT clinics.</li>
<li>Surgery centers and endoscopy centers with occasional expirations.</li>
<li>EMS agencies, fire departments and sheriff&rsquo;s offices. See <a href="/blog/fire-department-sheriff-controlled-substance-disposal/">fire, EMS and sheriff disposal</a>.</li>
<li>Researchers, schools, camps and other low-volume registrants.</li>
</ul>

<h2 id="tips">Tips for low-volume registrants</h2>
<ul>
<li>Order smaller quantities, so less expires on the shelf.</li>
<li>Check dates monthly and quarantine anything expired in the safe, still on the log.</li>
<li>Send expired stock out before your biennial inventory or any change in registrant.</li>
<li>Keep every Certificate of Destruction with your controlled substance records for at least two years.</li>
</ul>
<p>More on handling expired stock: <a href="/blog/expired-controlled-substances-disposal/">expired controlled substances</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Small-Quantity Controlled Disposal" }]} />
              <span className="eyebrow">DEA Compliance · Small Practices</span>
              <h1 className="ph1">Disposing of a Small Amount of Controlled Substances</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "&ldquo;Less than a pound.&rdquo; &ldquo;A very small clinic.&rdquo; &ldquo;Less than one bottle a year.&rdquo; That&rsquo;s how many of our customers describe what they have. The DEA rules don&rsquo;t shrink with the quantity, but the process can. Here&rsquo;s how to get a small amount of controlled substances destroyed properly without a pickup, an account or a minimum." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>A few vials? Send them today.</h3>
                  <p>{`No minimum, no pickup and no account to set up. We handle all of the DEA paperwork.`}</p>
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

                <RelatedPosts slug="small-quantity-controlled-substance-disposal" />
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
