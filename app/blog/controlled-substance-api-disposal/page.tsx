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

const PATH = "/blog/controlled-substance-api-disposal";
const TITLE = "Controlled Substance API Disposal: Testosterone, Ketamine and Other Bulk Powders";
const DESC = "How compounding pharmacies and 503B facilities dispose of expired or unwanted Schedule II to V bulk drug substances such as testosterone, ketamine and opioid powders: DEA rules, inventory, packing by weight, and records.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How do you dispose of controlled substance API?",
  "a": "Keep it secure and on your records, weigh it, and send it to a DEA-registered reverse distributor or destruction service while your registration is active. With our mail-back kit, we handle all of the DEA paperwork."
 },
 {
  "q": "Is testosterone powder a controlled substance?",
  "a": "Yes. Testosterone and its esters are Schedule III anabolic steroids, including bulk powder."
 },
 {
  "q": "Are expired compounded preparations with a controlled substance still controlled?",
  "a": "Yes. They stay on your records and go for DEA-compliant destruction."
 },
 {
  "q": "How long do I keep destruction records?",
  "a": "At least two years under federal rules. Some states require longer."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#which">Common controlled APIs in compounding</a></li>
<li><a href="#inventory">Count and record it</a></li>
<li><a href="#dispose">How to dispose of controlled API</a></li>
<li><a href="#bud">Expired preparations that contain a controlled substance</a></li>
<li><a href="#records">Records to keep</a></li></ol></div>
<h2 id="which">Common controlled APIs in compounding</h2>
<div style="overflow-x:auto"><table>
<thead><tr><th>API</th><th>Federal schedule</th></tr></thead>
<tbody>
<tr><td>Morphine, hydromorphone, fentanyl, methadone, cocaine HCl</td><td>II</td></tr>
<tr><td>Testosterone (cypionate, enanthate, propionate), nandrolone, oxandrolone, ketamine</td><td>III</td></tr>
<tr><td>Diazepam, midazolam, phenobarbital, modafinil, tramadol</td><td>IV</td></tr>
<tr><td>Pregabalin; gabapentin in some states</td><td>V</td></tr>
</tbody></table></div>

<h2 id="inventory">Count and record it</h2>
<ul>
<li>Controlled API is inventory under your DEA registration. Keep it secure and on your records until it ships.</li>
<li>Weigh it. Bulk powders are inventoried by weight, and Schedule II requires an exact count or measure.</li>
<li>Quarantine expired containers in the vault, labeled and still counted.</li>
<li>Include them in your <a href="/blog/dea-biennial-inventory-form/">biennial inventory</a>.</li>
</ul>

${BUY_CTL}
<h2 id="dispose">How to dispose of controlled API</h2>
<p>Controlled API goes to a DEA-registered reverse distributor or destruction service while your registration is active. Leave it in its original container with the label and lot number visible, note the weight, and pack it with the kit instructions.</p>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack it, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, it&rsquo;s destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction.</p>
<p>Kits are sized by volume, and large vault clean-outs can get a <a href="/get-a-quote/?role=Compounding">custom quote</a>. See also <a href="/blog/testosterone-disposal/">testosterone disposal</a> and <a href="/blog/ketamine-disposal/">ketamine disposal</a>.</p>

<h2 id="bud">Expired preparations that contain a controlled substance</h2>
<p>A compounded preparation that contains a controlled substance and has passed its beyond-use date is still controlled. Log it out of active stock, keep it secure, and send it for destruction the same way. See <a href="/blog/expired-compounded-medication-disposal/">expired compounded preparations</a>.</p>

<h2 id="records">Records to keep</h2>
<ul>
<li>Inventory and dispensing records showing the balance of each API.</li>
<li>The weight and lot of each container sent for destruction.</li>
<li>DEA destruction records and the Certificate of Destruction, kept at least two years.</li>
<li>Any <a href="/blog/dea-form-106/">DEA Form 106</a> theft or loss reports.</li>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Controlled API Disposal" }]} />
              <span className="eyebrow">Compounding · Controlled Substances</span>
              <h1 className="ph1">Controlled Substance API Disposal: Testosterone, Ketamine and Other Bulk Powders</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "A single bottle of controlled API can hold thousands of doses, which is exactly why DEA cares where it goes. Expired testosterone cypionate powder, ketamine, or an opioid you no longer compound has to be counted, kept secure and destroyed with records. Here&rsquo;s how compounders do it." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Clear expired controlled API out of the vault.</h3>
                  <p>{`Send it to us in a Controlled Substance Mail-Back Kit. We handle all of the DEA paperwork and send a Certificate of Destruction.`}</p>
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

                <RelatedPosts slug="controlled-substance-api-disposal" />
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
