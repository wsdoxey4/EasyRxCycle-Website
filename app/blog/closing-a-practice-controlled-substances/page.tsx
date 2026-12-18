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

const PATH = "/blog/closing-a-practice-controlled-substances";
const TITLE = "Closing a Medical, Veterinary or Dental Practice: Controlled Substances Checklist";
const DESC = "A closing checklist for medical, veterinary and dental practices: what to do with controlled substances, expired drugs, sharps and medical waste, DEA and state notices, and the records you must keep.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "What do I do with controlled substances when closing a practice?",
  "a": "Transfer usable stock to another DEA registrant with the proper records, and send everything else to a DEA-registered reverse distributor for destruction before your registration ends. Then surrender the registration with DEA Form 104."
 },
 {
  "q": "Can the buyer of my practice use my DEA registration?",
  "a": "No. DEA registrations can't be transferred. The buyer needs a registration of their own."
 },
 {
  "q": "How do I get rid of expired controlled substances fast?",
  "a": "Order a controlled substance mail-back kit, pack it and ship it back with the prepaid label. Easy Rx Cycle handles all of the DEA paperwork and sends a Certificate of Destruction."
 },
 {
  "q": "Do I need a pickup service to close a practice?",
  "a": "No. Mail-back kits cover controlled substances, non-controlled drugs, sharps and biohazard waste with no contract and no pickup visit."
 },
 {
  "q": "Do I get proof the drugs were destroyed?",
  "a": "Yes. Every order comes with a Certificate of Destruction you can keep in your closing file."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#why">Why this part trips people up</a></li>
<li><a href="#checklist">The closing checklist</a></li>
<li><a href="#controlled">Controlled substances</a></li>
<li><a href="#other">Expired drugs, sharps and medical waste</a></li>
<li><a href="#vet">Veterinary and dental notes</a></li>
<li><a href="#records">Records after you close</a></li></ol></div>
<h2 id="why">Why this part trips people up</h2>
<p>Most closing checklists cover patient records, leases and payroll. Controlled substances get a single line, and that&rsquo;s where practices get stuck: a safe full of expired vials, a DEA registration that can&rsquo;t be handed to the buyer, and a pickup company that wants a contract for one last visit.</p>
<p>The rule to remember: <strong>a DEA registration can&rsquo;t be transferred.</strong> Every controlled substance under it has to be transferred to another registrant or destroyed before the registration ends.</p>
<h2 id="checklist">The closing checklist</h2>
<ol>
<li><strong>Set the last day controlled substances will be used,</strong> and stop ordering well before it.</li>
<li><strong>Take a closing inventory</strong> of every controlled substance, by schedule.</li>
<li><strong>Arrange transfers</strong> of usable stock to the buyer or another registrant, with the DEA transfer records.</li>
<li><strong>Ship everything else for destruction:</strong> expired, partial, discontinued and unwanted controlled drugs.</li>
<li><strong>Clear the non-controlled drugs:</strong> expired and leftover prescription and OTC medications.</li>
<li><strong>Ship out sharps and biohazard waste</strong> so nothing is left in the building.</li>
<li><strong>Return unused DEA Form 222s</strong> and surrender the registration with <a href="/blog/dea-form-104-voluntary-surrender/">DEA Form 104</a>.</li>
<li><strong>Notify your state</strong> controlled substance registration and licensing board.</li>
<li><strong>Cancel recurring waste service</strong> in writing, inside the notice window in your agreement.</li>
<li><strong>Put the records in one file</strong> and decide who keeps them.</li>
</ol>
<h2 id="controlled">Controlled substances</h2>
<p>Usable stock can go to another registrant. Everything else goes to a DEA-registered reverse distributor for destruction. Easy Rx Cycle is DEA-registered to destroy controlled substances in all 50 states. You pack a <a href="/shop/controlled-substance-mail-back-kit/">controlled substance mail-back kit</a> and ship it back with the prepaid label, and <strong>we handle all of the DEA paperwork</strong> for the destruction. You get a Certificate of Destruction for your closing file. Kits start at ${CTL_FROM} and are sized by weight, so you don&rsquo;t pay for a pickup visit to clear one shelf.</p>
<p>If you&rsquo;re selling, decide with the buyer what they will take before closing day. Anything they don&rsquo;t want, and everything expired, should be gone before your registration ends.</p>
${BUY_CTL}
<h2 id="other">Expired drugs, sharps and medical waste</h2>
<ul>
<li><strong>Non-controlled medications</strong> (expired samples, antibiotics, injectables, OTC stock) go in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a>, from ${PHARMA_FROM}. Don&rsquo;t put them in the trash or down the drain.</li>
<li><strong>Sharps</strong> go out in a sealed, approved container. Our <a href="/shop/sharps-mail-back-kit/">sharps mail-back kits</a> start at ${SHARPS_FROM}.</li>
<li><strong>Biohazard waste</strong> (red-bag items) ships in a <a href="/shop/biohazard-mail-back-kit/">biohazard kit</a>, from ${BIO_FROM}.</li>
<li><strong>Hazardous drugs</strong> such as some chemotherapy agents and P-listed drugs need RCRA handling. <a href="/get-a-quote/">Ask us</a> if you aren&rsquo;t sure what you have.</li>
</ul>
<p>Mail-back fits a closing because there&rsquo;s no contract and no route to set up. Order the kits, ship them, done. If you&rsquo;re leaving a route pickup service, read <a href="/blog/how-to-switch-medical-waste-companies/">how to end a medical waste contract</a> before you give notice.</p>
<h2 id="vet">Veterinary and dental notes</h2>
<p><strong>Veterinary practices:</strong> the controlled substances are often ordered under one veterinarian&rsquo;s registration at the hospital&rsquo;s address. If that veterinarian is leaving, retiring or selling, their stock has to be transferred or destroyed even if the hospital stays open. Euthanasia solutions, ketamine, opioids and benzodiazepines usually make up most of it. See <a href="/blog/dea-registration-changes/">changing the DEA registrant at a clinic</a> and our <a href="/blog/how-to-dispose-of-controlled-drugs-for-veterinary-clinic/">veterinary controlled drug disposal guide</a>.</p>
<p><strong>Dental and oral surgery practices:</strong> sedation drugs such as midazolam and opioids are the usual controlled stock, plus local anesthetic cartridges, sharps and amalgam. Practices often need a letter or certificate showing the controlled drugs were destroyed. That&rsquo;s what the Certificate of Destruction is for.</p>
<p>Closing or selling a pharmacy? The steps differ: see <a href="/blog/closing-a-pharmacy/">closing a pharmacy or selling it</a>.</p>
<h2 id="records">Records after you close</h2>
<p>Keep controlled substance records for at least two years after closing: inventories, receiving and dispensing records, transfer records, your Certificate of Destruction and the Form 104 confirmation. Keep medical waste shipping records as your state requires. Name the person who will hold them, and tell your state board where they are if it asks.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Closing a Practice" }]} />
              <span className="eyebrow">Practice Closure</span>
              <h1 className="ph1">Closing a Practice: What to Do With Controlled Substances and Medical Waste</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>7 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "When a practice closes or sells, the controlled substances, expired drugs and medical waste don&rsquo;t close with it. They have to be transferred, destroyed or shipped out before the doors lock, and the paperwork has to prove it. Here&rsquo;s the checklist, for medical, veterinary and dental practices." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Closing out the safe?</h3>
                  <p>{`Controlled substance mail-back from ${CTL_FROM}. We do all of the DEA paperwork. Certificate of Destruction on every order, no contract.`}</p>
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

                <RelatedPosts slug="closing-a-practice-controlled-substances" />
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
