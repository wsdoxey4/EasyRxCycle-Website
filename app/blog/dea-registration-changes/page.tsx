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

const PATH = "/blog/dea-registration-changes";
const TITLE = "Changing Your DEA Registration: Moving, New Owner or New Registrant";
const DESC = "What happens to your controlled substances when you move, sell, change names, or a new veterinarian or physician takes over the DEA registration at a clinic. Address changes, ownership changes and expired stock.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Can I change the address on my DEA registration?",
  "a": "Yes, within the same state, by requesting a modification through DEA's online registration changes. Don't move controlled substances to the new address until DEA approves it."
 },
 {
  "q": "Do I need a new DEA registration if I move to another state?",
  "a": "Yes. A new state requires a new registration. The old one is surrendered, and its controlled substances are transferred or destroyed first."
 },
 {
  "q": "What happens to controlled substances when a veterinarian leaves the practice?",
  "a": "The stock ordered under that veterinarian's registration must be transferred to the incoming registrant with the required records, or destroyed through a reverse distributor, before the outgoing registration ends."
 },
 {
  "q": "Can a new owner use the old owner's DEA registration?",
  "a": "No. DEA registrations can't be assigned. The new owner registers separately, and DEA rules set out how the business's controlled substances transfer."
 },
 {
  "q": "What should I do with expired controlled substances during a change?",
  "a": "Ship them for destruction before the change. With Easy Rx Cycle you pack a mail-back kit and ship it back. We do the DEA paperwork and send a Certificate of Destruction."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#rule">The rule behind all of it</a></li>
<li><a href="#address">Moving to a new address</a></li>
<li><a href="#state">Moving to another state</a></li>
<li><a href="#owner">Selling or a new owner</a></li>
<li><a href="#registrant">A new registrant takes over the clinic</a></li>
<li><a href="#expired">Clear expired stock while you&rsquo;re at it</a></li></ol></div>
<h2 id="rule">The rule behind all of it</h2>
<p>A DEA registration covers one registrant at one location. It can be <strong>modified</strong> for some changes (a new address in the same state, a name change), but it can&rsquo;t be <strong>assigned</strong> to someone else. Modifications are requested through the DEA Diversion Control Division&rsquo;s online registration changes.</p>
<h2 id="address">Moving to a new address</h2>
<p>Moving within the same state is a modification. Request the address change and <strong>wait for DEA&rsquo;s approval before moving any controlled substances</strong>. Until it&rsquo;s approved, the new location isn&rsquo;t registered to hold them. Many states also need their own registration updated.</p>
<p>A move is the easiest time to leave the expired stock behind for good. Ship it for destruction before you pack, so you aren&rsquo;t moving drugs you will never use.</p>
<h2 id="state">Moving to another state</h2>
<p>A new state means a new state license and a new DEA registration. The old registration is surrendered with <a href="/blog/dea-form-104-voluntary-surrender/">DEA Form 104</a>, and the controlled substances under it are transferred to another registrant or destroyed before it ends.</p>
<h2 id="owner">Selling or a new owner</h2>
<p>The new owner needs their own registration. DEA rules also set out a process for transferring a business&rsquo;s controlled substances to the buyer, which includes notifying DEA in advance (at least 14 days for a full transfer of business) and taking an inventory on the transfer date. Anything the buyer won&rsquo;t take, and anything expired, should be destroyed before the sale closes. The full checklist is in <a href="/blog/closing-a-practice-controlled-substances/">closing or selling a practice</a>.</p>
<h2 id="registrant">A new registrant takes over the clinic</h2>
<p>This is the change that catches clinics off guard, especially veterinary hospitals and medical practices owned by someone other than the doctor. The controlled substances are ordered under one doctor&rsquo;s registration. When that doctor leaves or retires, their stock doesn&rsquo;t automatically become the next doctor&rsquo;s.</p>
<ul>
<li><strong>Usable stock</strong> can be transferred from the outgoing registrant to the incoming one, with the transfer records DEA requires.</li>
<li><strong>Expired, partial or unwanted stock</strong> should be destroyed through a reverse distributor before the outgoing registration ends.</li>
<li><strong>The incoming registrant</strong> starts with a clean inventory of what they actually received.</li>
</ul>
<p>Doing the clean-out first makes the transfer smaller and the incoming doctor&rsquo;s records cleaner. Easy Rx Cycle destroys it for you: pack a <a href="/shop/controlled-substance-mail-back-kit/">controlled substance mail-back kit</a>, ship it back with the prepaid label, and <strong>we handle all of the DEA paperwork</strong>. Kits start at ${CTL_FROM}.</p>
${BUY_CTL}
<h2 id="expired">Clear expired stock while you&rsquo;re at it</h2>
<p>Every one of these changes involves counting what&rsquo;s in the safe. That count almost always turns up expired vials and partial bottles. Destroying them now means fewer lines on the transfer, a cleaner <a href="/blog/controlled-substance-inventory-and-recordkeeping/">inventory</a>, and nothing for an inspector to question later. See our <a href="/blog/dea-inspection-checklist/">DEA inspection checklist</a> for what else to tidy up.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "DEA Registration Changes" }]} />
              <span className="eyebrow">DEA Registration</span>
              <h1 className="ph1">Changing Your DEA Registration: Moving, New Owner or New Registrant</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Some DEA changes are a quick update. Others end a registration and leave controlled substances that have to be transferred or destroyed. Here&rsquo;s which is which, and what to do with the drugs in each case." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Changing registrants or moving?</h3>
                  <p>{`Clear the expired stock first. Controlled substance mail-back from ${CTL_FROM}, and we do all of the DEA paperwork.`}</p>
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

                <RelatedPosts slug="dea-registration-changes" />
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
