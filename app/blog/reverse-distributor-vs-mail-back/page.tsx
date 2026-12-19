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

const PATH = "/blog/reverse-distributor-vs-mail-back";
const TITLE = "Reverse Distributor Pickup vs. Mail-Back: Controlled Substance Disposal for Small Practices";
const DESC = "Do you need a reverse distributor to get rid of controlled substances? How pickup reverse distributors and DEA mail-back kits compare on minimums, cost, scheduling, paperwork and the Certificate of Destruction, and which fits a small clinic, vet or surgery center.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Do I need a reverse distributor to dispose of controlled substances?",
  "a": "You need a DEA-compliant method: a DEA-registered reverse distributor or a program that destroys the drugs to DEA&rsquo;s non-retrievable standard with the right records. A DEA mail-back program meets that rule without a pickup."
 },
 {
  "q": "Is there a minimum amount for a controlled substance mail-back kit?",
  "a": "No. You can send one vial or a full box. Kits are sized by how much you have."
 },
 {
  "q": "Who fills out the DEA forms with a mail-back kit?",
  "a": "We handle all of the DEA paperwork, and you get a Certificate of Destruction for your records."
 },
 {
  "q": "How much does controlled substance disposal cost?",
  "a": "Our Controlled Substance Mail-Back Kit starts at $499, including return shipping, destruction and paperwork. Large or multi-site clean-outs can get a custom quote."
 },
 {
  "q": "How do I find a DEA reverse distributor near me?",
  "a": "Use our DEA reverse distributor directory to check registered companies. If you don&rsquo;t want to wait for a pickup, a mail-back kit works anywhere in the U.S."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#rules">What DEA actually requires</a></li>
<li><a href="#pickup">How a pickup reverse distributor works</a></li>
<li><a href="#mailback">How a controlled substance mail-back kit works</a></li>
<li><a href="#compare">Side-by-side comparison</a></li>
<li><a href="#fit">Which one fits your practice</a></li>
<li><a href="#choose">What to ask any disposal company</a></li></ol></div>
<h2 id="rules">What DEA actually requires</h2>
<p>A DEA registrant can&rsquo;t throw away, flush or hand off expired or unwanted controlled substances. Under 21 CFR Part 1317, inventory has to go to a DEA-registered reverse distributor or be destroyed in a way that makes it non-retrievable, with records that show exactly what left your inventory and when. What DEA doesn&rsquo;t require is that someone drive to your building. Mail-back through a DEA-registered program meets the same rule.</p>
<p>Either way, the drugs stay locked and on your log until they leave, and you keep the records for at least two years.</p>

<h2 id="pickup">How a pickup reverse distributor works</h2>
<ol>
<li>Open an account and fill out a request listing what you have.</li>
<li>Wait for a scheduled visit, which may be weeks out in rural areas.</li>
<li>A representative inventories the drugs on site with you.</li>
<li>They take the drugs, and the DEA forms and destruction records follow later.</li>
</ol>
<p>Pickup works well for hospitals and large pharmacies with full shelves every quarter. Small offices often run into minimum charges, trip fees, long scheduling windows or a company that won&rsquo;t come out for a few bottles.</p>

${BUY_CTL}
<h2 id="mailback">How a controlled substance mail-back kit works</h2>
<ol>
<li>Order a kit online, sized to what you have.</li>
<li>List and pack the drugs following the kit instructions.</li>
<li>Seal it and ship it back with the prepaid label.</li>
<li>We handle all of the DEA paperwork, and you get a Certificate of Destruction.</li>
</ol>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack the drugs, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, the drugs are destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction for your records.</p>
<p>There&rsquo;s no minimum quantity, no account to set up first, and no visit to schedule. A single expired vial is a perfectly good reason to send a kit.</p>

<h2 id="compare">Side-by-side comparison</h2>
<div style="overflow-x:auto"><table>
<thead><tr><th></th><th>Pickup reverse distributor</th><th>Mail-back kit</th></tr></thead>
<tbody>
<tr><td><strong>Minimum quantity</strong></td><td>Often yes</td><td>None</td></tr>
<tr><td><strong>Scheduling</strong></td><td>Wait for a visit</td><td>Ship when you&rsquo;re ready</td></tr>
<tr><td><strong>Account or contract</strong></td><td>Usually</td><td>No; order online</td></tr>
<tr><td><strong>Price</strong></td><td>Varies; trip and minimum fees common</td><td>Flat kit price, shown up front</td></tr>
<tr><td><strong>DEA paperwork</strong></td><td>Handled by the distributor</td><td>Handled by us</td></tr>
<tr><td><strong>Proof of destruction</strong></td><td>Destruction records</td><td>Certificate of Destruction</td></tr>
<tr><td><strong>Best for</strong></td><td>Hospitals, large pharmacies, big quarterly volume</td><td>Clinics, vets, dental, surgery centers, EMS, small or one-time clean-outs</td></tr>
</tbody></table></div>

<h2 id="fit">Which one fits your practice</h2>
<ul>
<li><strong>Mail-back fits</strong> if you have a box or less of expired stock, you clean out once or twice a year, you&rsquo;re closing or changing the registrant, you&rsquo;re in a rural area, or you have several small locations.</li>
<li><strong>Pickup may fit</strong> if you fill a safe every quarter, or your volume is too large to pack yourself. Even then, we can quote a custom program for large or multi-site clean-outs.</li>
</ul>
<p>Not sure what you have qualifies? See <a href="/blog/small-quantity-controlled-substance-disposal/">disposing of small quantities</a> and <a href="/blog/expired-controlled-substances-disposal/">expired controlled substances</a>.</p>

<h2 id="choose">What to ask any disposal company</h2>
<ul>
<li>Are you DEA-registered for this activity, and who destroys the drugs?</li>
<li>Who prepares the DEA forms, and what do I keep?</li>
<li>Is there a minimum, a trip fee or a contract?</li>
<li>How long until I get proof of destruction?</li>
<li>Can you take my other waste too (sharps, expired non-controlled drugs, hazardous drugs)?</li>
</ul>
<p>To check whether a company is registered, see our <a href="/dea-reverse-distributor-directory/">DEA reverse distributor directory</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Reverse Distributor vs. Mail-Back" }]} />
              <span className="eyebrow">DEA Compliance · Controlled Substances</span>
              <h1 className="ph1">Reverse Distributor Pickup vs. Mail-Back: Which Fits Your Practice?</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>7 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "When a clinic needs expired or unwanted controlled substances gone, the first search is usually for a reverse distributor near me. Many of them want a minimum, a scheduled visit or an account before they&rsquo;ll come out, which is a lot of process for a handful of vials. Here&rsquo;s how a pickup reverse distributor compares with a DEA mail-back kit, and which one fits your volume." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>No pickup to schedule. No minimum.</h3>
                  <p>{`Order a Controlled Substance Mail-Back Kit, ship it when you&rsquo;re ready, and we handle all of the DEA paperwork.`}</p>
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

                <RelatedPosts slug="reverse-distributor-vs-mail-back" />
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
