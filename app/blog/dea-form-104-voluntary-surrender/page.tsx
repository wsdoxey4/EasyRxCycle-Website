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

const PATH = "/blog/dea-form-104-voluntary-surrender";
const TITLE = "DEA Form 104: Voluntary Surrender of a DEA Registration (2026)";
const DESC = "What DEA Form 104 is, when practitioners use it (closing, retiring, moving out of state, giving up controlled substances), what to do with the controlled substances on hand first, and what records to keep.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "What is DEA Form 104?",
  "a": "DEA Form 104 is the Voluntary Surrender of Controlled Substances Privileges. A registrant uses it to give up a DEA registration, usually when closing, retiring, selling a practice, moving to another state, or stopping controlled substance use."
 },
 {
  "q": "Can I transfer my DEA registration to the person buying my practice?",
  "a": "No. A DEA registration belongs to one registrant at one location and can't be assigned. The buyer needs a registration of their own, and usable stock moves to them only with the proper transfer records."
 },
 {
  "q": "What do I do with expired controlled substances when I close?",
  "a": "Send them to a DEA-registered reverse distributor for destruction before your registration ends. With Easy Rx Cycle you pack a mail-back kit and ship it back with the prepaid label. We handle the DEA paperwork and send a Certificate of Destruction."
 },
 {
  "q": "Do I need to return unused DEA 222 forms?",
  "a": "Yes. Unused DEA Form 222 order forms belong to the registration and should be returned to DEA when you surrender it."
 },
 {
  "q": "How long do I keep controlled substance records after closing?",
  "a": "At least two years under DEA rules. Some states require longer, so check with your state board."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#what">What DEA Form 104 is</a></li>
<li><a href="#when">When practitioners use it</a></li>
<li><a href="#drugs">What to do with the drugs on hand first</a></li>
<li><a href="#steps">Step by step</a></li>
<li><a href="#records">Records to keep after you surrender</a></li></ol></div>
<h2 id="what">What DEA Form 104 is</h2>
<p>DEA Form 104 is the <strong>Voluntary Surrender of Controlled Substances Privileges</strong>. Signing it ends your authority to order, store, administer, prescribe or dispense controlled substances under that registration. It can be completed through the DEA Diversion Control Division&rsquo;s online registration services, and a DEA investigator can also take a signed paper copy.</p>
<p>A DEA registration belongs to one registrant at one address. It can&rsquo;t be handed to a buyer, a partner or the next veterinarian. So when you stop practicing at a location, the registration ends there, and every controlled substance registered to it has to go somewhere legal.</p>
<h2 id="when">When practitioners use it</h2>
<ul>
<li><strong>Closing or retiring.</strong> The practice is shutting down and nobody will handle controlled substances at that address under your registration.</li>
<li><strong>Selling the practice.</strong> The buyer needs a registration of their own. Yours ends.</li>
<li><strong>Moving to another state.</strong> DEA registrations are tied to a state license, so a new state means a new registration, and the old one is surrendered.</li>
<li><strong>Dropping controlled substances.</strong> A clinic decides to stop stocking them entirely (some med spas, IV hydration clinics and urgent cares do this).</li>
<li><strong>Leaving a practice where the stock is under your number.</strong> Common in veterinary medicine, where one doctor&rsquo;s registration often covers the whole hospital&rsquo;s inventory.</li>
</ul>
<p>Form 104 is also used when DEA asks a registrant to surrender for cause. This guide covers the ordinary, voluntary case.</p>
<h2 id="drugs">What to do with the drugs on hand first</h2>
<p>Before the registration ends, every controlled substance under it needs a legal destination. There are two:</p>
<ol>
<li><strong>Transfer usable stock to another registrant,</strong> such as the buyer of your practice or a colleague who will use it, with the DEA transfer records that go with it.</li>
<li><strong>Destroy everything else through a DEA-registered reverse distributor.</strong> Expired vials, partial bottles, discontinued products and anything nobody will take.</li>
</ol>
<p>Most closing practices do some of both, and almost all of them find more expired stock than they expected. Easy Rx Cycle destroys it for you: you pack the kit, ship it back with the prepaid label, and <strong>we handle all of the DEA destruction paperwork</strong>, including the Form 41 record. You get a Certificate of Destruction for your files. Kits start at ${CTL_FROM} and are sized by weight, so a small clean-out stays affordable.</p>
<p>Do this before you surrender, not after. Once the registration ends you no longer have the authority to hold controlled substances at all.</p>
${BUY_CTL}
<h2 id="steps">Step by step</h2>
<ol>
<li><strong>Take a closing inventory</strong> of every controlled substance on hand, by schedule. Keep it with your records.</li>
<li><strong>Decide what is usable and who will take it.</strong> Arrange any transfers to another registrant.</li>
<li><strong>Ship the rest for destruction.</strong> Order a <a href="/shop/controlled-substance-mail-back-kit/">controlled substance mail-back kit</a>, pack it, and ship it back. We do the DEA paperwork.</li>
<li><strong>Return unused DEA Form 222 order forms</strong> to DEA. They belong to the registration and shouldn&rsquo;t sit in a desk drawer.</li>
<li><strong>Submit Form 104</strong> online or through your DEA field office.</li>
<li><strong>Tell your state.</strong> Many states issue their own controlled substance registration and expect notice too. Your state board can tell you what it needs.</li>
<li><strong>File everything together:</strong> the closing inventory, transfer records, Certificate of Destruction and your Form 104 confirmation.</li>
</ol>
<p>Selling or closing? Our guide to <a href="/blog/closing-a-practice-controlled-substances/">closing a medical, veterinary or dental practice</a> walks through the whole closing checklist, and <a href="/blog/dea-registration-changes/">changing your DEA registration</a> covers moves, new owners and a new registrant taking over.</p>
<h2 id="records">Records to keep after you surrender</h2>
<p>Controlled substance records must be kept for at least two years, and surrendering doesn&rsquo;t erase that duty. Keep your last <a href="/blog/controlled-substance-inventory-and-recordkeeping/">biennial and closing inventories</a>, receiving and dispensing records, transfer records and your Certificate of Destruction somewhere you can produce them if DEA or your state asks. Your state may require longer.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "DEA Form 104" }]} />
              <span className="eyebrow">DEA Forms</span>
              <h1 className="ph1">DEA Form 104: Voluntary Surrender of a DEA Registration</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "DEA Form 104 is how a registrant gives up a DEA registration on purpose. Most practitioners only see it once: when they close, retire, sell, move to another state, or stop handling controlled substances. The form is short. The part people get stuck on is the controlled substances still sitting in the safe." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Clearing out before you surrender?</h3>
                  <p>{`Controlled substance mail-back kits from ${CTL_FROM}, sized by weight. We do all of the DEA paperwork. Certificate of Destruction on every order.`}</p>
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

                <RelatedPosts slug="dea-form-104-voluntary-surrender" />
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
