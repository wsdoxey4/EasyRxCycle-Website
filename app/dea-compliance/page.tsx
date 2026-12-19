import type { Metadata } from "next";
import Header from "@/components/Header";
import KitCTA from "@/components/KitCTA";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE, abs } from "@/lib/site";
import { fromPrice, money } from "@/lib/shop";

// Hub (pillar) for every DEA compliance guide and template. Links down to each spoke; each spoke links back
// through RelatedPosts -> the controlled-substance pillar. Prices read from the catalog.
const CTL_FROM = money(fromPrice("controlled"));

const PATH = "/dea-compliance";
const TITLE = "DEA Compliance for Practices: Forms, Records, Inspections and Destruction";
const DESC = "Every DEA compliance guide and free template in one place: closing or changing a registration, Form 104, 41, 106 and 222, controlled substance logs, the biennial inventory, inspection prep, and destroying expired controlled substances.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "website", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

type Card = { href: string; t: string; d: string };
const GROUPS: { id: string; h: string; lead: string; cards: Card[] }[] = [
  { id: "changes", h: "Something changing at your practice?", lead: "Closings, sales, moves and new registrants are when controlled substances have to be transferred or destroyed.", cards: [
    { href: "/blog/closing-a-practice-controlled-substances/", t: "Closing or selling a practice", d: "The closing checklist for controlled substances, drugs, sharps and records." },
    { href: "/blog/dea-form-104-voluntary-surrender/", t: "DEA Form 104", d: "Voluntary surrender of a DEA registration, and what to do with the drugs first." },
    { href: "/blog/dea-registration-changes/", t: "DEA registration changes", d: "Moving, a new owner, or a new veterinarian or physician taking over." },
    { href: "/blog/dea-registration-renewal/", t: "DEA registration renewal", d: "Deadlines, fees, the training attestation, and what happens if it lapses." },
    { href: "/blog/opening-a-practice-checklist/", t: "Opening a practice checklist", d: "DEA, OSHA and waste setup to finish before your first patient." },
    { href: "/blog/closing-a-pharmacy/", t: "Closing or selling a pharmacy", d: "The 14-day DEA notice, closing inventory, transfers and record custody." },
  ] },
  { id: "records", h: "Records and inspections", lead: "Most inspection findings at small practices are paperwork gaps. These close them.", cards: [
    { href: "/blog/dea-inspection-checklist/", t: "DEA inspection checklist", d: "What investigators check, and how to find the gaps first." },
    { href: "/blog/controlled-substance-log-template/", t: "Controlled substance log template", d: "Free printable perpetual log, one sheet per drug." },
    { href: "/blog/dea-biennial-inventory-form/", t: "DEA biennial inventory form", d: "Free template plus exact vs estimated count rules." },
    { href: "/blog/controlled-substance-inventory-and-recordkeeping/", t: "Inventory and recordkeeping", d: "What records to keep, how, and for how long." },
    { href: "/blog/medication-destruction-record/", t: "Medication destruction record", d: "Free template for clinics, long-term care and hospice." },
    { href: "/blog/dea-form-106/", t: "DEA Form 106", d: "Reporting theft or significant loss." },
    { href: "/resources/certificate-of-destruction/", t: "Certificate of Destruction", d: "What it must include, how long to keep it, samples." },
  ] },
  { id: "destruction", h: "Destroying controlled substances", lead: "Expired and unwanted controlled substances go to a DEA-registered reverse distributor. We handle all of the DEA paperwork.", cards: [
    { href: "/blog/how-to-properly-destroy-controlled-drugs-dea-forms-222-41-and-cod-explained/", t: "How controlled drugs are destroyed", d: "Forms 222 and 41 and the Certificate of Destruction, explained." },
    { href: "/blog/dea-form-41-requirements-and-pdf/", t: "DEA Form 41", d: "What it records and who completes it." },
    { href: "/blog/how-to-fill-out-dea-form-222/", t: "DEA Form 222", d: "How Schedule II order forms work." },
    { href: "/blog/reverse-distribution-for-controlled-substances/", t: "Reverse distribution", d: "How a reverse distributor handles controlled substances." },
    { href: "/blog/controlled-substance-wastage-requirements/", t: "Wasting controlled substances", d: "Wasted doses versus expired inventory." },
    { href: "/blog/expired-controlled-substances-disposal/", t: "Expired controlled substances", d: "How to quarantine, log and dispose of expired stock." },
    { href: "/blog/reverse-distributor-vs-mail-back/", t: "Reverse distributor vs. mail-back", d: "Pickup or mail-back: minimums, scheduling and paperwork compared." },
    { href: "/blog/small-quantity-controlled-substance-disposal/", t: "Small quantities", d: "A few vials? No pickup minimum, same DEA rules." },
    { href: "/our-solutions/controlled-substance-destruction/", t: "Our controlled substance destruction", d: "Mail-back kits sized by weight, all 50 states." },
  ] },
  { id: "practice", h: "By practice and drug", lead: "Guides for the practices and drugs we see most often.", cards: [
    { href: "/blog/veterinary-reverse-distributor/", t: "Veterinary clinics", d: "Euthanasia solution, ketamine and a change of DEA-registered vet." },
    { href: "/blog/fire-department-sheriff-controlled-substance-disposal/", t: "Fire, EMS and sheriff’s offices", d: "Expired unit stock, jail medical and drop boxes." },
    { href: "/blog/testosterone-disposal/", t: "Testosterone", d: "Schedule III vials, pellets and creams for TRT clinics." },
    { href: "/blog/ketamine-disposal/", t: "Ketamine", d: "Expired vials, wastage and clinic closings." },
    { href: "/blog/controlled-substance-api-disposal/", t: "Compounders: controlled API", d: "Testosterone, ketamine and other bulk powders." },
    { href: "/blog/dental-office-waste-disposal/", t: "Dental offices", d: "Sedation drugs plus every other dental waste stream." },
  ] },
];

const TEMPLATES: Card[] = [
  { href: "/downloads/controlled-substance-log-template.pdf", t: "Controlled substance log (PDF)", d: "Perpetual log with running balance." },
  { href: "/downloads/dea-biennial-inventory-form.pdf", t: "Biennial inventory form (PDF)", d: "Schedule II and III to V sheets." },
  { href: "/downloads/medication-destruction-record-template.pdf", t: "Medication destruction record (PDF)", d: "Two-signature record with tracking." },
  { href: "/downloads/dea-form-106-theft-loss-worksheet.pdf", t: "DEA Form 106 prep worksheet (PDF)", d: "Theft or loss details before filing." },
  { href: "/downloads/dea-form-41-prep-checklist.pdf", t: "DEA Form 41 prep checklist (PDF)", d: "What to gather before destruction." },
];

const faqs = [
  { q: "Who handles the DEA paperwork when I destroy controlled substances with Easy Rx Cycle?", a: "We do. You pack the controlled substance kit and ship it back with the prepaid label. We handle all of the DEA paperwork for the destruction and send you a Certificate of Destruction." },
  { q: "What happens to controlled substances when a practice closes?", a: "Usable stock can be transferred to another registrant with the proper records. Everything else is destroyed through a DEA-registered reverse distributor before the registration is surrendered." },
  { q: "How long do I keep DEA records?", a: "At least two years. Some states require longer." },
  { q: "Do you serve my state?", a: "Yes. Easy Rx Cycle destroys controlled substances for practices in all 50 states." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "CollectionPage", "@id": `${abs(PATH)}#collection`, name: TITLE, description: DESC, url: abs(PATH), publisher: { "@id": `${SITE.url}/#organization` },
      hasPart: GROUPS.flatMap((g) => g.cards).map((c) => ({ "@type": "WebPage", url: abs(c.href), name: c.t })) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main">
        <section className="sec" style={{ paddingTop: "clamp(30px,4vw,52px)", paddingBottom: "0" }}>
          <div className="blogwrap">
            <article className="article">
              <Breadcrumbs items={[{ name: "Resources", href: "/resources/" }, { name: "DEA Compliance" }]} />
              <span className="eyebrow">DEA Compliance Hub</span>
              <h1 className="ph1">DEA Compliance for Practices</h1>
              <p className="article-lead">Forms, records, inspections and practice changes, plus free templates. And when it&rsquo;s time to get rid of expired controlled substances, we do the DEA paperwork for you.</p>
              <KitCTA cat="controlled" />
              <div className="prose">
                {GROUPS.map((g) => (
                  <div key={g.id}>
                    <h2 id={g.id}>{g.h}</h2>
                    <p>{g.lead}</p>
                    <div className="grid8" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", marginTop: "14px" }}>
                      {g.cards.map((c) => (<a className="svc" key={c.href} href={c.href}><h4>{c.t}</h4><p>{c.d}</p></a>))}
                    </div>
                  </div>
                ))}
                <h2 id="templates">Free printable templates</h2>
                <div className="grid8" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", marginTop: "14px" }}>
                  {TEMPLATES.map((c) => (<a className="svc" key={c.href} href={c.href} data-cta="template_download" target="_blank" rel="noopener"><h4>{c.t}</h4><p>{c.d}</p></a>))}
                </div>

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>Expired controlled substances? We do the paperwork.</h3>
                  <p>{`Controlled substance mail-back kits from ${CTL_FROM}, sized by weight. Pack it, ship it back prepaid, and get a Certificate of Destruction.`}</p>
                  <div className="b">
                    <a className="btn btn-primary" href="/shop/controlled-substance-mail-back-kit/">Shop the kit <span className="ar">→</span></a>
                    <a className="btn btn-outline-w" href="/get-a-quote/">Get a quote</a>
                  </div>
                </div>
                <div className="postfaq">
                  <h2>Frequently asked questions</h2>
                  <div className="faq" style={{ marginTop: "18px" }}>
                    {faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
                  </div>
                </div>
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
