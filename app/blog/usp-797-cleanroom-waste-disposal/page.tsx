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

const PATH = "/blog/usp-797-cleanroom-waste-disposal";
const TITLE = "USP 797 Cleanroom Waste: What Goes in the Trash and What Doesn't";
const DESC = "How sterile compounding cleanrooms handle waste under USP 797: garb, wipes, packaging and empty containers, waste from hazardous drug compounding, sharps, failed preparations, and how to remove waste without compromising the classified area.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Is cleanroom garb regulated medical waste?",
  "a": "Not from non-hazardous sterile compounding; it&rsquo;s usually ordinary trash. Garb from hazardous drug compounding is trace hazardous drug waste."
 },
 {
  "q": "Where do failed sterile preparations go?",
  "a": "They&rsquo;re drug waste. Non-hazardous preparations go in a pharmaceutical waste kit for incineration; controlled ones go for DEA-compliant destruction."
 },
 {
  "q": "Does USP 797 set waste disposal rules?",
  "a": "USP 797 focuses on keeping the classified area clean. Disposal rules come from EPA, DEA, OSHA, your state and, for hazardous drugs, USP 800."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#trash">Usually ordinary trash</a></li>
<li><a href="#drug">Drug waste</a></li>
<li><a href="#hd">Waste from hazardous drug compounding</a></li>
<li><a href="#sharps">Sharps</a></li>
<li><a href="#remove">Removing waste from the cleanroom</a></li></ol></div>
<h2 id="trash">Usually ordinary trash</h2>
<p>From non-hazardous sterile compounding, these are generally not regulated medical waste:</p>
<ul>
<li>Gowns, gloves, shoe covers, hair and beard covers, masks and sleeve covers.</li>
<li>Sterile 70% alcohol wipes and lint-free wipes used for cleaning and disinfection.</li>
<li>Outer packaging, overwraps, empty IV bags and empty non-hazardous vials.</li>
</ul>
<p>Check your state&rsquo;s medical waste and pharmaceutical waste rules; a few states are stricter.</p>

${BUY_PHARMA}
<h2 id="drug">Drug waste</h2>
<p>Partial vials, failed or discarded preparations, expired preparations and leftover components are drug waste, not trash. Non-hazardous drug waste goes in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a> (from ${PHARMA_FROM}) for incineration. Anything containing a controlled substance goes for DEA-compliant destruction. See <a href="/blog/expired-compounded-medication-disposal/">expired compounded preparations</a>.</p>

<h2 id="hd">Waste from hazardous drug compounding</h2>
<p>When you compound hazardous drugs, USP &lt;800&gt; applies on top of &lt;797&gt;. Garb, gloves, liners and routine cleaning wipes from the HD buffer room and C-PEC are trace hazardous drug waste for yellow <a href="/shop/trace-chemo-mail-back-kit/">trace chemo containers</a>. Partial HD vials and spill cleanup go in hazardous waste. See <a href="/blog/hazardous-drug-spill-and-c-pec-wipe-disposal/">spill and C-PEC wipe disposal</a>.</p>

<h2 id="sharps">Sharps</h2>
<p>Needles, syringes with needles, glass ampules and broken vials go in a sharps container. Syringes holding hazardous drug go in a trace chemo sharps container. Sharps Mail-Back Kits start at ${SHARPS_FROM}.</p>

<h2 id="remove">Removing waste from the cleanroom</h2>
<ul>
<li>Use covered, cleanable containers and empty them at least daily.</li>
<li>Bag waste inside the room and carry it out through the anteroom on your normal path, without opening the bag in the classified area.</li>
<li>Don&rsquo;t store cardboard or waste in the buffer room.</li>
<li>Write waste removal into your SOPs and cleaning logs.</li>
</ul>
<p>The full picture is in <a href="/blog/compounding-pharmacy-waste-disposal/">compounding pharmacy waste disposal</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "USP 797 Cleanroom Waste" }]} />
              <span className="eyebrow">Compounding · Sterile</span>
              <h1 className="ph1">USP 797 Cleanroom Waste: What Goes in the Trash and What Doesn&rsquo;t</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>5 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Sterile compounding produces a lot of waste, and most of it is ordinary trash. The trouble is the part that isn&rsquo;t: drug waste, hazardous drug waste and sharps. Here&rsquo;s how to sort cleanroom waste and move it out without compromising the classified area." }} />

              <KitCTA cat="pharma" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="pharma" place="end" />
                <div className="postcta">
                  <h3>Keep drug waste out of the cleanroom trash.</h3>
                  <p>{`A pharmaceutical waste kit for failed and expired preparations, trace chemo containers for HD waste, and a Certificate of Destruction every time.`}</p>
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

                <RelatedPosts slug="usp-797-cleanroom-waste-disposal" />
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
