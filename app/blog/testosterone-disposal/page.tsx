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

const PATH = "/blog/testosterone-disposal";
const TITLE = "How to Dispose of Testosterone: Vials, Pellets and Syringes (Schedule III Rules)";
const DESC = "How TRT clinics, men&rsquo;s health practices and pharmacies dispose of expired testosterone cypionate and enanthate vials, pellets and creams, plus the used syringes. Why testosterone is Schedule III, what DEA requires, and how to send it for destruction.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "Is testosterone a controlled substance?",
  "a": "Yes. Testosterone and its esters are Schedule III anabolic steroids under federal law, including vials, pellets, gels, creams and compounded product."
 },
 {
  "q": "How do clinics dispose of expired testosterone vials?",
  "a": "Keep them locked and on the log, then send them to a DEA-registered reverse distributor or destruction service. With our mail-back kit, we handle all of the DEA paperwork."
 },
 {
  "q": "Can testosterone go in a pharmaceutical waste bin?",
  "a": "No. Because it&rsquo;s Schedule III, it needs DEA-compliant destruction. Pharmaceutical waste bins are for non-controlled drugs."
 },
 {
  "q": "Where do used testosterone syringes go?",
  "a": "In a sharps container. Empty syringes and needles are sharps waste, not controlled substance waste."
 },
 {
  "q": "Can a patient return testosterone to the clinic?",
  "a": "Not into the clinic&rsquo;s inventory. Patients should use a DEA-authorized take-back site or mail-back envelope for leftover medication."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#schedule">Why testosterone is controlled</a></li>
<li><a href="#clinics">Disposal for clinics and pharmacies</a></li>
<li><a href="#forms">Vials, pellets, creams and compounded product</a></li>
<li><a href="#sharps">Used syringes and needles</a></li>
<li><a href="#patients">What to tell patients</a></li></ol></div>
<h2 id="schedule">Why testosterone is controlled</h2>
<p>Under the Anabolic Steroid Control Act, testosterone and its esters (cypionate, enanthate, undecanoate, propionate) are Schedule III anabolic steroids. That covers injectable vials, pellets, gels, creams and compounded preparations. A clinic that stocks or dispenses testosterone needs a DEA registration, a log and secure storage, and has to dispose of it through a DEA-compliant method.</p>
<p>Drugs often used alongside testosterone, such as anastrozole, are not federally controlled; hCG is regulated as a prescription drug and some states add their own rules. Non-controlled drugs go in a <a href="/shop/pharmaceutical-waste-mail-back-kit/">pharmaceutical waste kit</a> (from ${PHARMA_FROM}).</p>

${BUY_CTL}
<h2 id="clinics">Disposal for clinics and pharmacies</h2>
<p>Expired, damaged, recalled and unwanted testosterone is inventory. Keep it locked and on the log until it goes to a DEA-registered reverse distributor or destruction service while your registration is active.</p>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack the drugs, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, the drugs are destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction for your records.</p>
<p>Kits are sized by volume, from a few vials to a full clean-out. Clinics with steady expirations can put a kit on auto-ship and save 20%. More on clinic compliance: <a href="/blog/how-to-dispose-of-controlled-drugs-for-trt-clinics/">controlled drug disposal for TRT clinics</a>.</p>

<h2 id="forms">Vials, pellets, creams and compounded product</h2>
<ul>
<li><strong>Multi-dose vials:</strong> an opened vial past its beyond-use date is waste. Log it out as expired and quarantine it with other expired stock.</li>
<li><strong>Pellets:</strong> unused or expired pellets are inventory and go for destruction like vials.</li>
<li><strong>Gels and creams:</strong> unused tubes and pumps in clinic stock go for destruction.</li>
<li><strong>Compounded testosterone:</strong> it&rsquo;s still Schedule III; treat it the same way.</li>
<li><strong>Wastage:</strong> drug left in a syringe after an in-office dose is wasted at the point of care with a witness and logged. It isn&rsquo;t sent for destruction.</li>
</ul>

<h2 id="sharps">Used syringes and needles</h2>
<p>Empty syringes and needles from injections go in a sharps container, not the controlled substance kit. Clinics doing in-office injections usually keep a 1-quart or 2-gallon container in each room. Sharps Mail-Back Kits start at ${SHARPS_FROM}. See <a href="/blog/sharps-disposal-by-mail/">sharps disposal by mail</a>.</p>

<h2 id="patients">What to tell patients</h2>
<p>Patients who self-inject at home should use a sharps container for syringes and a DEA-authorized take-back site or mail-back envelope for leftover medication. Patients can&rsquo;t return their prescribed testosterone to the clinic&rsquo;s inventory.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Testosterone Disposal" }]} />
              <span className="eyebrow">Controlled Substances · TRT</span>
              <h1 className="ph1">How to Dispose of Testosterone: Vials, Pellets and Syringes</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>6 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Testosterone is a Schedule III controlled substance, so a clinic&rsquo;s expired or unwanted vials, pellets and creams can&rsquo;t go in the trash or a regular drug bin. One customer called us about seventy bottles at once. Here&rsquo;s how clinics dispose of testosterone properly, and what to do with the syringes." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Expired testosterone in the cabinet?</h3>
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

                <RelatedPosts slug="testosterone-disposal" />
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
