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

const PATH = "/blog/closing-a-pharmacy";
const TITLE = "Closing a Pharmacy or Selling It: DEA, Inventory and Records Checklist (2026)";
const DESC = "What to do when a pharmacy closes or changes ownership: DEA notice and the 14-day rule for transfers, the closing inventory, Schedule II transfers on Form 222, destroying what won't transfer, state board steps, hazardous drugs and record custody.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "What do I do with controlled substances when closing a pharmacy?",
  "a": "Transfer saleable stock to another registrant (Schedule II on DEA Form 222 or CSOS, Schedules III to V on invoice) and send expired or unsellable stock for destruction while your registration is still active. Take a closing inventory and keep every record."
 },
 {
  "q": "Do I have to notify DEA when a pharmacy is sold?",
  "a": "Yes. Give written notice to your local DEA Diversion office at least 14 days before the transfer, naming both parties, their DEA numbers, the transfer date and whether business continues at the same location."
 },
 {
  "q": "Does the DEA registration transfer to the new owner of a pharmacy?",
  "a": "No. A DEA registration can't be sold or assigned. The buyer needs their own registration for the location before controlled substances are transferred to them."
 },
 {
  "q": "Who keeps the records when a pharmacy closes?",
  "a": "Controlled substance records must be kept for at least two years. In a sale the buyer usually takes custody; in a closing another pharmacy often agrees to keep them. The state board needs to know where they are."
 },
 {
  "q": "How do I destroy controlled substances when a pharmacy closes?",
  "a": "Send them to a reverse distributor or DEA-registered destruction service while your registration is active. With our Controlled Substance Mail-Back Kit, we handle all of the DEA paperwork and send a Certificate of Destruction."
 },
 {
  "q": "What about hazardous drugs when a pharmacy closes?",
  "a": "RCRA hazardous pharmaceuticals must be managed as hazardous waste under EPA Subpart P, in their own container, and never put in the trash or drain. Non-hazardous medications go for destruction separately."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#paths">Closing vs. selling: the two paths</a></li>
<li><a href="#notify">Notify DEA and the state board</a></li>
<li><a href="#inventory">The closing inventory</a></li>
<li><a href="#transfer">Transferring controlled substances to a buyer</a></li>
<li><a href="#destroy">Destroying what won&rsquo;t transfer</a></li>
<li><a href="#hazardous">Hazardous and non-controlled drugs</a></li>
<li><a href="#records">Records: who keeps what</a></li>
<li><a href="#checklist">Closing checklist</a></li></ol></div>
<h2 id="paths">Closing vs. selling: the two paths</h2>
<ul>
<li><strong>Selling or merging into another pharmacy (change of ownership).</strong> The controlled substance inventory usually transfers to the buyer, who needs their own DEA registration for the location. The seller&rsquo;s registration ends when the transfer is complete.</li>
<li><strong>Closing with no buyer.</strong> Saleable stock can be sold to another registrant. Everything else, including expired, damaged and unsellable controlled substances, goes for destruction. Then the registration is surrendered.</li>
</ul>
<p>Most closings are a mix: some stock goes to a buyer and the rest goes for destruction. Either way, nothing should be left in the safe when the registration ends.</p>

<h2 id="notify">Notify DEA and the state board</h2>
<ul>
<li><strong>DEA, at least 14 days ahead</strong> of transferring the business or its controlled substances to another registrant. Send written notice to your local DEA Diversion office with the name, address and DEA number of both parties, the date of transfer, and whether the business will continue at the same location.</li>
<li><strong>The state board of pharmacy.</strong> Most boards require advance notice of a closing or change of ownership, a closing inventory, and a plan for prescription records. Many also require the pharmacy license and any state controlled substance registration to be returned. Check your board&rsquo;s closing rules early; some set notice periods of 14 to 30 days and require patient notice.</li>
<li><strong>Wholesalers and payers.</strong> Close accounts, stop auto-shipments, and update your CSOS certificates.</li>
</ul>

<h2 id="inventory">The closing inventory</h2>
<p>On the day of transfer or closing, take a complete inventory of every controlled substance on hand. DEA expects an exact count for Schedule II and for any open container of Schedule III to V holding more than 1,000 tablets or capsules; estimates are allowed for other open Schedule III to V containers. Record the date, whether it was taken at the opening or close of business, and who took it. Our free <a href="/blog/dea-biennial-inventory-form/">inventory form</a> works for a closing inventory.</p>
<p>In a sale, both the seller and the buyer keep a copy. The inventory becomes the buyer&rsquo;s initial inventory and the seller&rsquo;s final one.</p>

<h2 id="transfer">Transferring controlled substances to a buyer</h2>
<ul>
<li><strong>Schedule II</strong> transfers on DEA Form 222 (or CSOS) issued by the buyer.</li>
<li><strong>Schedules III to V</strong> transfer on an invoice or record showing the drug, strength, quantity, date and both parties&rsquo; DEA numbers.</li>
<li>The buyer must already hold a DEA registration for the location before the transfer.</li>
<li>Transfers to another pharmacy that aren&rsquo;t part of a sale are limited: the 5% rule caps how much a pharmacy may distribute to other registrants in a year without a distributor registration.</li>
</ul>

${BUY_CTL}
<h2 id="destroy">Destroying what won&rsquo;t transfer</h2>
<p>Expired, damaged, recalled, returned-to-stock and unsellable controlled substances don&rsquo;t go to a buyer. Send them for destruction while the registration is still active; only an active registrant can transfer to a reverse distributor.</p>
<p>With a <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack the inventory and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong> and send you a Certificate of Destruction for your closing file. Larger closings, with a full safe or multiple locations, can get a custom quote. See our <a href="/our-solutions/controlled-substance-destruction/">controlled substance destruction</a> service.</p>

<h2 id="hazardous">Hazardous and non-controlled drugs</h2>
<ul>
<li><strong>RCRA hazardous pharmaceuticals</strong> (some chemo drugs, nicotine replacement, warfarin, many aerosols and others) are hazardous waste under <a href="/blog/epa-subpart-p-explained/">Subpart P</a>. They can&rsquo;t go in the trash or the drain, and they need their own container.</li>
<li><strong>Non-hazardous, non-controlled drugs</strong> that won&rsquo;t sell or transfer go for destruction in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a> (from ${PHARMA_FROM}).</li>
<li><strong>Sharps</strong> from immunizations go in a <a href="/blog/sharps-disposal-by-mail/">sharps mail-back container</a>.</li>
<li>Keep the Certificates of Destruction. An inspector reviewing the closing will want to see where every drug went.</li>
</ul>

<h2 id="records">Records: who keeps what</h2>
<p>DEA requires controlled substance records to be kept for at least two years. When a pharmacy closes, those records, plus prescription files and patient profiles, still have to be kept and available. In a sale, the buyer usually takes custody. In a closing, another pharmacy often agrees to keep them, and the state board must be told where they are. Records to keep in the closing file:</p>
<ul>
<li>The closing inventory.</li>
<li>Form 222s and invoices for every transfer.</li>
<li>Certificates of Destruction for everything destroyed.</li>
<li>Any <a href="/blog/dea-form-106/">DEA Form 106</a> theft or loss reports.</li>
<li>The notice letters sent to DEA and the state board.</li>
</ul>

<h2 id="checklist">Closing checklist</h2>
<ul>
<li>&#9744; Check state board notice rules and set the closing or transfer date</li>
<li>&#9744; Written notice to DEA at least 14 days before any transfer</li>
<li>&#9744; Notice to the state board (and to patients, if required)</li>
<li>&#9744; Buyer&rsquo;s DEA registration confirmed (sale only)</li>
<li>&#9744; Closing inventory taken and signed</li>
<li>&#9744; Schedule II transferred on Form 222 or CSOS; III to V on invoice</li>
<li>&#9744; Expired and unsellable controlled substances sent for destruction</li>
<li>&#9744; Hazardous, non-hazardous and sharps waste sent for destruction</li>
<li>&#9744; Registration surrendered with <a href="/blog/dea-form-104-voluntary-surrender/">DEA Form 104</a> or allowed to end</li>
<li>&#9744; State license and state controlled substance registration returned</li>
<li>&#9744; Record custody arranged and reported to the board</li>
</ul>
<p>Closing a clinic, dental or veterinary practice instead? See <a href="/blog/closing-a-practice-controlled-substances/">closing a practice with controlled substances</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Closing a Pharmacy" }]} />
              <span className="eyebrow">DEA Compliance · Pharmacy</span>
              <h1 className="ph1">Closing a Pharmacy or Selling It: DEA, Inventory and Records Checklist</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>8 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Whether a pharmacy is closing for good, being bought by another pharmacy, or moving, the controlled substances on the shelf have to go somewhere legal, on paper, before the registration ends. Here&rsquo;s the order to do it in, what DEA expects, and how to handle everything that won&rsquo;t transfer." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Closing or selling? Clear the safe the right way.</h3>
                  <p>{`Send expired and unsellable controlled substances to us while your registration is active. We handle all of the DEA paperwork and send a Certificate of Destruction for your closing file.`}</p>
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

                <RelatedPosts slug="closing-a-pharmacy" />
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
