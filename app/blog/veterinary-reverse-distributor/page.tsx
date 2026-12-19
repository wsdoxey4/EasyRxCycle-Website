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

const PATH = "/blog/veterinary-reverse-distributor";
const TITLE = "Veterinary Reverse Distributor: How Vet Clinics Get Rid of Expired Controlled Drugs";
const DESC = "How veterinary clinics dispose of expired euthanasia solution, ketamine, Telazol, opioids and benzodiazepines: reverse distributor vs. mail-back, what happens when the DEA-registered vet changes, and the records to keep.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs: { q: string; a: string }[] = [
 {
  "q": "How do vet clinics dispose of expired euthanasia solution?",
  "a": "Pentobarbital euthanasia solution is a controlled substance. Expired bottles stay in the safe and on the log until they go to a DEA-registered reverse distributor or destruction service. Never pour it out or put it in the trash."
 },
 {
  "q": "Do I need a reverse distributor for a vet clinic?",
  "a": "You need DEA-compliant destruction. A pickup reverse distributor works, and so does a DEA mail-back kit, which has no minimum and no visit to schedule."
 },
 {
  "q": "What happens to controlled drugs when the DEA-registered vet leaves?",
  "a": "Take a full inventory, transfer what the incoming registrant will keep with the proper DEA records, and destroy the rest while the outgoing registration is active. The new vet needs their own registration first."
 },
 {
  "q": "Is ketamine a controlled substance for vets?",
  "a": "Yes. Ketamine and Telazol are Schedule III and must be logged and destroyed through a DEA-compliant method."
 },
 {
  "q": "Is gabapentin controlled for veterinary use?",
  "a": "Not federally, but several states make it Schedule V. Where it&rsquo;s scheduled, log and destroy it like any other controlled drug."
 }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-12-18", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs(SITE.ogImage) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const BODY = `<div class="tocbox"><h4>In this guide</h4><ol><li><a href="#drugs">Controlled drugs vet clinics stock</a></li>
<li><a href="#how">How to dispose of them</a></li>
<li><a href="#registrant">When the DEA-registered vet changes</a></li>
<li><a href="#mobile">Mobile, farm-call and multi-site practices</a></li>
<li><a href="#records">Records to keep</a></li></ol></div>
<h2 id="drugs">Controlled drugs vet clinics stock</h2>
<div style="overflow-x:auto"><table>
<thead><tr><th>Drug</th><th>Federal schedule</th></tr></thead>
<tbody>
<tr><td>Pentobarbital euthanasia solution (e.g., Fatal-Plus)</td><td>II</td></tr>
<tr><td>Pentobarbital + phenytoin (e.g., Euthasol)</td><td>III</td></tr>
<tr><td>Hydromorphone, fentanyl, morphine, methadone</td><td>II</td></tr>
<tr><td>Ketamine, Telazol (tiletamine-zolazepam), buprenorphine</td><td>III</td></tr>
<tr><td>Butorphanol, diazepam, midazolam, phenobarbital, alprazolam</td><td>IV</td></tr>
<tr><td>Gabapentin</td><td>Not federal; Schedule V in several states</td></tr>
</tbody></table></div>
<p>Every one of these needs a log, secure storage and DEA-compliant destruction when it expires or is no longer wanted.</p>

${BUY_CTL}
<h2 id="how">How to dispose of them</h2>
<p>Expired and unwanted controlled drugs go to a DEA-registered reverse distributor or destruction service while the clinic&rsquo;s registration is active. Quarantine them in the safe, keep them on the log, and send them out. Residual drug in a syringe after a dose is different: that&rsquo;s wastage, recorded with a witness on the log, not inventory.</p>
<p>With our <a href="/shop/controlled-substance-mail-back-kit/">Controlled Substance Mail-Back Kit</a> (from ${CTL_FROM}), you pack the drugs, seal the box and ship it back prepaid. <strong>We handle all of the DEA paperwork</strong>, the drugs are destroyed to DEA&rsquo;s non-retrievable standard, and you get a Certificate of Destruction for your records.</p>
<p>No pickup, no minimum and no account to set up first, which fits most clinics&rsquo; once- or twice-a-year clean-out. See <a href="/blog/reverse-distributor-vs-mail-back/">reverse distributor pickup vs. mail-back</a>.</p>

<h2 id="registrant">When the DEA-registered vet changes</h2>
<p>At many clinics, the controlled drugs sit under one veterinarian&rsquo;s DEA registration. When that vet retires, leaves or sells, the drugs can&rsquo;t simply stay on the shelf for the next vet. Before the change:</p>
<ul>
<li>Take a full inventory of every controlled drug on hand, with an exact count of Schedule II.</li>
<li>Decide what moves to the incoming vet&rsquo;s registration and what gets destroyed. A move to another registrant is a transfer with its own DEA records; for Schedule II, the receiving registrant issues the order form.</li>
<li>Send everything expired, opened or unwanted for destruction while the outgoing registration is still active.</li>
<li>The incoming vet needs their own DEA registration for the location before they receive or order anything.</li>
<li>Keep the inventory, transfer records and Certificate of Destruction in the clinic file.</li>
</ul>
<p>Most clinics find it simplest to destroy the old stock and let the new registrant order fresh. More detail: <a href="/blog/dea-registration-changes/">DEA registration changes</a> and <a href="/blog/closing-a-practice-controlled-substances/">closing a practice</a>.</p>

<h2 id="mobile">Mobile, farm-call and multi-site practices</h2>
<p>Each location needs its own registration, and drugs carried in a vehicle stay under the registrant&rsquo;s control. Multi-site groups can send a kit from each location or ask us to <a href="/get-a-quote/?role=Veterinary">quote a program</a> across all of them.</p>

<h2 id="records">Records to keep</h2>
<ul>
<li>Controlled drug logs for every bottle, with patient, client, dose and witness for waste. Use our free <a href="/blog/controlled-substance-log-template/">log template</a>.</li>
<li>Biennial inventory, every two years.</li>
<li>Destruction records and Certificates of Destruction.</li>
<li>Theft or loss reports on <a href="/blog/dea-form-106/">DEA Form 106</a>.</li>
</ul>
<p>Every other vet waste stream is covered in our <a href="/blog/veterinary-waste-disposal/">veterinary waste disposal guide</a>.</p>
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
              <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: "Veterinary Reverse Distributor" }]} />
              <span className="eyebrow">Veterinary · Controlled Substances</span>
              <h1 className="ph1">Veterinary Reverse Distributor: Getting Rid of Expired Controlled Drugs</h1>
              <div className="byline">
                <a className="who" href="/author/william-doxey/">William Doxey</a>
                <span className="dot-sep" />
                <span>Dec 18, 2026</span>
                <span className="dot-sep" />
                <span>7 min read</span>
              </div>
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: "Every vet clinic ends up with expired euthanasia solution, ketamine and sedation drugs in the safe. A reverse distributor that serves hospitals may not want a clinic&rsquo;s few bottles, and the rules get stricter when the vet whose DEA registration covers the practice leaves. Here&rsquo;s how vet clinics clear controlled drugs out legally, and what to do at a change of registrant." }} />

              <KitCTA cat="controlled" />
              <div className="prose">
                <div dangerouslySetInnerHTML={{ __html: BODY }} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Clear out the vet safe the easy way.</h3>
                  <p>{`Send expired euthanasia solution, ketamine and sedation drugs to us. We handle all of the DEA paperwork and send a Certificate of Destruction.`}</p>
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

                <RelatedPosts slug="veterinary-reverse-distributor" />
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
