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

const PATH = "/blog/glp1-pen-disposal";
const TITLE = "How to Dispose of Ozempic, Wegovy, Zepbound and Mounjaro Pens (2026)";
const DESC = "How to dispose of used GLP-1 pens and needles: Ozempic, Wegovy, Zepbound, Mounjaro and compounded semaglutide or tirzepatide. What goes in a sharps container, what doesn&rsquo;t, and options for weight-loss clinics and people injecting at home.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How do I dispose of a used Ozempic pen?",
  "a": "Put the used needle in a sharps container after every dose. When the pen is empty or expired, follow its instructions; most people put it in the sharps container too."
 },
 {
  "q": "Can I throw a Wegovy or Zepbound pen in the trash?",
  "a": "No. Wegovy, Zepbound and Mounjaro pens have a built-in needle, so the whole used pen goes in a sharps container."
 },
 {
  "q": "Are GLP-1 pens recyclable?",
  "a": "No. Used pens and needles should never go in the recycling."
 },
 {
  "q": "Where do I take a full sharps container of used pens?",
  "a": "It depends on your state and county. If there&rsquo;s no free drop-off near you, a prepaid mail-back sharps container works anywhere in the U.S."
 },
 {
  "q": "What do I do with expired compounded semaglutide?",
  "a": "Leftover or expired medication isn&rsquo;t sharps waste. Clinics use a pharmaceutical waste kit; patients can use a pharmacy take-back site."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#pens">Which pens have built-in needles</a></li>
<li><a href="#container">Use a sharps container</a></li>
<li><a href="#home">For people injecting at home</a></li>
<li><a href="#clinics">For weight-loss and med spa clinics</a></li>
<li><a href="#vials">Compounded vials and leftover medication</a></li></ol></div>
<h2 id="pens">Which pens have built-in needles</h2>
<div style="overflow-x:auto"><table>
<thead><tr><th>Product</th><th>Pen type</th><th>What goes in the sharps container</th></tr></thead>
<tbody>
<tr><td><strong>Wegovy</strong></td><td>Single-dose pen with a hidden needle</td><td>The whole pen after each use</td></tr>
<tr><td><strong>Zepbound</strong></td><td>Single-dose pen with a hidden needle</td><td>The whole pen after each use</td></tr>
<tr><td><strong>Mounjaro</strong></td><td>Single-dose pen with a hidden needle</td><td>The whole pen after each use</td></tr>
<tr><td><strong>Ozempic</strong></td><td>Multi-dose pen; attach a new needle each time</td><td>The used needle after every dose, and the pen when it&rsquo;s empty or expired</td></tr>
<tr><td><strong>Saxenda, Victoza</strong></td><td>Multi-dose pen with separate needles</td><td>The used needle after every dose, and the pen when it&rsquo;s done</td></tr>
</tbody></table></div>
<p>Always follow the instructions that came with your pen. If you&rsquo;re unsure, put the whole pen in the sharps container.</p>

${BUY_SHARPS}
<h2 id="container">Use a sharps container</h2>
<ul>
<li>Use an FDA-cleared sharps container with a tight lid. Don&rsquo;t recap, bend or remove needles from pens.</li>
<li>Stop at the fill line, about three-quarters full, then seal it.</li>
<li>Never put pens or needles loose in the trash, in the recycling or down the toilet.</li>
<li>Keep the container out of reach of children and pets.</li>
</ul>

<h2 id="home">For people injecting at home</h2>
<p>Rules for disposing of a full home sharps container depend on your state and county. Some have free drop-off sites; many don&rsquo;t, and some don&rsquo;t allow sharps in household trash at all. A mail-back sharps container is the option that works anywhere: fill it, seal it, ship it back prepaid, and it&rsquo;s destroyed. A 1-quart container holds months of weekly single-dose pens for one person. Sharps Mail-Back Kits start at ${SHARPS_FROM}. See <a href="/blog/sharps-disposal-by-mail/">sharps disposal by mail</a> and <a href="/blog/how-to-dispose-of-sharps-containers-a-complete-guide-by-state/">where to dispose of sharps containers by state</a>.</p>

<h2 id="clinics">For weight-loss and med spa clinics</h2>
<p>Clinics that give in-office injections or teach patients their first dose produce used pens and needles every day. Under OSHA&rsquo;s Bloodborne Pathogens Standard they go into a sharps container at the point of use, and the full container is regulated medical waste. Most clinics keep a 1-quart or 2-gallon container in each room and put kits on auto-ship to save 20%. If your clinic also stocks controlled weight-loss drugs such as phentermine, see <a href="/blog/how-to-dispose-of-controlled-drugs-for-weight-loss-clinics/">controlled drug disposal for weight-loss clinics</a>.</p>

<h2 id="vials">Compounded vials and leftover medication</h2>
<ul>
<li>Syringes and needles used with compounded semaglutide or tirzepatide go in the sharps container.</li>
<li>Expired or unused medication isn&rsquo;t sharps waste. Clinics send it in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a> (from ${PHARMA_FROM}). Patients can use a pharmacy take-back site.</li>
<li>Unopened pens that are expired go the same way as leftover medication.</li>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "GLP-1 Pen Disposal" }]} />
              <span className="eyebrow">Sharps · GLP-1</span>
              <h1 className="ph1">How to Dispose of Ozempic, Wegovy, Zepbound and Mounjaro Pens</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Weekly GLP-1 injections mean a steady stream of used pens and pen needles, at home and in weight-loss clinics. They can&rsquo;t go loose in the trash or the recycling bin. Here&rsquo;s how to dispose of each type of pen, what to do with compounded vials and syringes, and the simplest option if your area has no drop-off." }} />

              <KitCTA cat="sharps" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="sharps" place="end" />
                <div className="postcta">
                  <h3>A sharps container that ships itself back.</h3>
                  <p>{`Fill it with used GLP-1 pens and needles, seal it, and mail it back prepaid. Every container is destroyed and documented.`}</p>
                  <div className="b">
                    <a className="btn btn-primary" href="/get-a-quote/">Get a same-day quote <span className="ar">→</span></a>
                    <a className="btn btn-outline-w" href="/shop/">Shop all kits</a>
                  </div>
                </div>

                <p className="post-related"><strong>Related guide:</strong> <a href="/blog/glp-1-vial-disposal-for-clinics/">GLP-1 vial disposal for clinics</a></p>

                <div className="postfaq">
                  <h2>Frequently asked questions</h2>
                  <div className="faq" style={{ marginTop: "18px" }}>
                    {faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
                  </div>
                </div>

                <p style={{ fontSize: "14px", color: "var(--slate)" }}>This guide is general information, not legal advice. DEA, OSHA and state rules change; check the current rules for your situation.</p>

                <RelatedPosts slug="glp1-pen-disposal" />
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
