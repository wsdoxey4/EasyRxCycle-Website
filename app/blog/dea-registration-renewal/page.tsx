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

const PATH = "/blog/dea-registration-renewal";
const TITLE = "DEA Registration Renewal: Deadlines, Fees and What Happens If It Lapses (2026)";
const DESC = "How to renew a DEA registration: when renewal opens, the current fees, the online renewal steps, the MATE training attestation, what happens if your registration expires, and what to do with controlled substances if you aren't renewing.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How often do you renew a DEA registration?",
  "a": "Every three years for practitioners, mid-level practitioners, pharmacies, hospitals, clinics and teaching institutions. Every year for manufacturers, distributors, importers, exporters, researchers and narcotic treatment programs."
 },
 {
  "q": "How much does DEA registration renewal cost?",
  "a": "$888 for three years for practitioners, pharmacies, hospitals and clinics. Researchers and narcotic treatment programs pay $296 a year, distributors $1,850 a year and manufacturers $3,699 a year. Some government facilities are exempt."
 },
 {
  "q": "When can I renew my DEA registration?",
  "a": "DEA emails a renewal notice about 60 days before the expiration date, and you can renew online from then until the expiration date. Renew early in case your state license, address or payment needs fixing."
 },
 {
  "q": "Is there a grace period for an expired DEA registration?",
  "a": "DEA currently allows reinstatement during the calendar month after expiration. But you may not handle controlled substances at all while the registration is expired, and after that month you must apply for a new registration."
 },
 {
  "q": "What is the MATE Act training requirement for DEA renewal?",
  "a": "Since June 27, 2023, practitioners applying for or renewing a DEA registration must attest to one-time completion of 8 hours of training on treating and managing patients with opioid or other substance use disorders. Some board-certified specialists and recent graduates meet it automatically."
 },
 {
  "q": "What should I do with controlled substances if I'm not renewing?",
  "a": "Dispose of them before the registration expires. Only an active registrant can transfer controlled substances to a reverse distributor for destruction. Send them to us in a Controlled Substance Mail-Back Kit; we handle all of the DEA paperwork and send a Certificate of Destruction."
 },
 {
  "q": "Does a DEA registration transfer to a new state?",
  "a": "No. A DEA registration is tied to one location in one state. Moving to another state requires a new registration there, backed by a license in that state."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#when">When to renew</a></li>
<li><a href="#fees">Renewal fees by registration type</a></li>
<li><a href="#how">How to renew online</a></li>
<li><a href="#before">Check these before you renew</a></li>
<li><a href="#lapse">What happens if your registration expires</a></li>
<li><a href="#not-renewing">If you aren&rsquo;t renewing</a></li>
<li><a href="#changes">Renewing after a move or change</a></li></ol></div>
<h2 id="when">When to renew</h2>
<ul>
<li><strong>Every three years</strong> for practitioners (physicians, dentists, veterinarians, PAs, NPs and other mid-level practitioners), pharmacies, hospitals and clinics, and teaching institutions.</li>
<li><strong>Every year</strong> for manufacturers, distributors, importers, exporters, researchers, analytical labs and narcotic treatment programs.</li>
</ul>
<p>Your expiration date is on your registration certificate and in your DEA account. DEA sends a renewal notice by email about 60 days before the expiration date, to the email address on the registration. If that address is an old one, you won&rsquo;t get the reminder, so put the date in your own calendar and keep the email current.</p>
<p>Renew early. Online renewal usually processes quickly, but problems with a state license, an address or a payment can take time to fix.</p>

<h2 id="fees">Renewal fees by registration type</h2>
<div style="overflow-x:auto"><table>
<thead><tr><th>Registrant</th><th>Renewal period</th><th>Fee</th></tr></thead>
<tbody>
<tr><td>Practitioners and mid-level practitioners, pharmacies, hospitals and clinics, teaching institutions</td><td>3 years</td><td>$888</td></tr>
<tr><td>Researchers, analytical labs, narcotic treatment programs</td><td>1 year</td><td>$296</td></tr>
<tr><td>Distributors, importers, exporters</td><td>1 year</td><td>$1,850</td></tr>
<tr><td>Manufacturers</td><td>1 year</td><td>$3,699</td></tr>
</tbody></table></div>
<p>Federal, state and local government facilities and officials can qualify for a fee exemption. Fees are set by DEA regulation and can change, so confirm the amount when you renew.</p>

<h2 id="how">How to renew online</h2>
<ol>
<li>Go to the renewal page on DEA&rsquo;s Diversion Control website and log in with your DEA number and the credentials for your registration.</li>
<li>Review every field: name, registered address, schedules, business activity and state license numbers.</li>
<li>Answer the liability questions (license actions, convictions, controlled substance surrenders). A &ldquo;yes&rdquo; needs an explanation and can slow approval.</li>
<li>Complete the training attestation (see below), if you are a practitioner.</li>
<li>Pay the fee by card.</li>
<li>Save the confirmation, and print the new certificate when it&rsquo;s issued.</li>
</ol>
<p>Renew online. A paper renewal that DEA hasn&rsquo;t received by the expiration date is returned, and you&rsquo;d have to apply for a new registration instead.</p>

<h2 id="before">Check these before you renew</h2>
<ul>
<li><strong>Your state license and state controlled substance registration.</strong> DEA registration depends on active state authority in the same state. If either has lapsed, fix that first.</li>
<li><strong>Your registered address.</strong> A DEA registration is tied to one location. If you&rsquo;ve moved, update it before or during renewal (see <a href="/blog/dea-registration-changes/">DEA registration changes</a>).</li>
<li><strong>Your schedules.</strong> Drop schedules you no longer need, or add ones you do.</li>
<li><strong>The MATE training attestation.</strong> Since June 2023, practitioners renewing or applying must attest that they&rsquo;ve completed the one-time 8 hours of training on opioid and substance use disorders required by the MATE Act (some board-certified specialists and recent graduates qualify automatically).</li>
<li><strong>Your records.</strong> Renewal is a good time to confirm your <a href="/blog/dea-biennial-inventory-form/">biennial inventory</a> is current and your <a href="/blog/controlled-substance-log-template/">controlled substance logs</a> reconcile.</li>
</ul>

<h2 id="lapse">What happens if your registration expires</h2>
<p>The day it expires, you can&rsquo;t legally order, prescribe, administer, dispense or store controlled substances under it. That&rsquo;s true even if you renew a few days later: there&rsquo;s no legal cover for the gap.</p>
<p>DEA currently allows an expired registration to be reinstated during the calendar month after it expires. After that, you have to file a brand-new application and wait for a new registration, which can take weeks. In the meantime, prescriptions you write for controlled substances can be rejected and your supplier will stop shipping.</p>
<p>If your registration has expired, stop handling controlled substances, keep the stock you have secured and counted, and renew or reapply right away.</p>

${BUY_CTL}
<h2 id="not-renewing">If you aren&rsquo;t renewing</h2>
<p>Retiring, closing, selling the practice or giving up controlled substances? Deal with the inventory <strong>before</strong> the registration expires. Only an active registrant can transfer controlled substances to a reverse distributor for destruction. Let it lapse with stock on the shelf and you&rsquo;ve created a problem with no easy fix.</p>
<ol>
<li>Take a closing inventory of everything on hand.</li>
<li>Send expired, unwanted and leftover controlled substances to us for destruction with a <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}). We handle all of the DEA paperwork and send you a Certificate of Destruction.</li>
<li>Then surrender the registration with <a href="/blog/dea-form-104-voluntary-surrender/">DEA Form 104</a>, or simply let it expire once nothing is left.</li>
<li>Keep your controlled substance records for at least two years.</li>
</ol>
<p>Closing a whole practice? See our <a href="/blog/closing-a-practice-controlled-substances/">closing checklist</a>.</p>

<h2 id="changes">Renewing after a move or change</h2>
<p>A new address in the same state is a modification you can request online. A move to a different state needs a new registration in the new state; the old registration doesn&rsquo;t transfer. A change of ownership for a pharmacy or clinic usually needs a new registration as well. Plan the timing so the old registration stays active until any controlled stock has been transferred or destroyed.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "DEA Registration Renewal" }]} />
              <span className="eyebrow">DEA Compliance · Registration</span>
              <h1 className="ph1">DEA Registration Renewal: Deadlines, Fees and What Happens If It Lapses</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>8 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Most practitioner and pharmacy DEA registrations renew every three years, online, for $888. The process is simple. The trap is the deadline: if the registration expires, you can&rsquo;t legally handle controlled substances until it&rsquo;s reinstated. Here&rsquo;s the renewal timeline, the fees, the steps, and what to do with your controlled stock if you&rsquo;re not renewing." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Not renewing? Clear the safe first.</h3>
                  <p>{`Send leftover and expired controlled substances to us while your registration is active. We handle all of the DEA paperwork and send a Certificate of Destruction.`}</p>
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

                <RelatedPosts slug="dea-registration-renewal" />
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
