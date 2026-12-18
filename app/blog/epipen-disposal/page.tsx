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

const PATH = "/blog/epipen-disposal";
const TITLE = "How to Dispose of an EpiPen (Used or Expired)";
const DESC = "How to dispose of used and expired EpiPens and other epinephrine auto-injectors at home, at school and at work: sharps containers, take-back and mail-back options.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Can I throw an EpiPen in the trash?",
  "a": "Not loose. An auto-injector has a needle, so put it in a sharps container and dispose of the container through a take-back, drop-off or mail-back program."
 },
 {
  "q": "What do I do with an expired EpiPen?",
  "a": "Replace it, then put the expired one in a sharps container like any other used needle."
 },
 {
  "q": "Can a pharmacy take my old EpiPen?",
  "a": "Some pharmacies and hospitals run sharps take-back programs. Call ahead to check."
 },
 {
  "q": "How do schools dispose of expired EpiPens?",
  "a": "In a sharps container kept in the health office, shipped out when full. A mail-back kit includes the container and prepaid label."
 },
 {
  "q": "Is a mail-back sharps kit legal?",
  "a": "Yes. Our kits use FDA-cleared containers and prepaid shipping authorized for sharps, and you get a Certificate of Destruction."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#used">After it&rsquo;s been used</a></li>
<li><a href="#expired">Expired auto-injectors</a></li>
<li><a href="#home">At home</a></li>
<li><a href="#school">Schools and workplaces</a></li></ol></div>
<h2 id="used">After it&rsquo;s been used</h2>
<p>If someone has used an auto-injector, get emergency care first. Many people hand the used injector to the EMS crew or the emergency department, which disposes of it as a sharp. If you&rsquo;re left with it, put it needle-end first into a sharps container.</p>
<h2 id="expired">Expired auto-injectors</h2>
<p>Replace an expired auto-injector right away, and dispose of the old one the same way as a used one: in a sharps container. Don&rsquo;t try to fire it, take it apart or remove the needle.</p>
<h2 id="home">At home</h2>
<ul>
<li>Use an FDA-cleared sharps container, or a <a href="/blog/how-to-dispose-of-sharps-at-home/">heavy-duty plastic container</a> if your local rules allow it.</li>
<li>Check whether your pharmacy, hospital or community runs a sharps drop-off or take-back program.</li>
<li>Or use a <a href="/shop/sharps-mail-back-kit/">sharps mail-back kit</a>: fill it, seal it, and mail it back with the prepaid label. Kits start at ${SHARPS_FROM}.</li>
</ul>
${BUY_SHARPS}
<h2 id="school">Schools and workplaces</h2>
<p>School nurses, camps, gyms and workplaces with stock epinephrine replace auto-injectors every year, so expired ones pile up. Keep a sharps container in the health office, put used and expired injectors in it, and ship it out when it&rsquo;s full. A <a href="/shop/sharps-mail-back-kit/">sharps mail-back kit</a> includes the container and the return label, and you get a Certificate of Destruction for your records. See also <a href="/blog/workplace-sharps-and-medication-disposal/">workplace sharps and medication disposal</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "EpiPen Disposal" }]} />
              <span className="eyebrow">Sharps Disposal</span>
              <h1 className="ph1">How to Dispose of an EpiPen (Used or Expired)</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>4 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "An epinephrine auto-injector has a needle, so used or expired, it&rsquo;s a sharp. It never goes in the household trash or recycling loose. Here&rsquo;s what to do with one at home, at school and at work." }} />

              <KitCTA cat="sharps" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="sharps" place="end" />
                <div className="postcta">
                  <h3>A sharps container that mails itself back.</h3>
                  <p>{`Sharps mail-back kits from ${SHARPS_FROM}. Prepaid both ways, Certificate of Destruction on every order.`}</p>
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

                <RelatedPosts slug="epipen-disposal" />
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
