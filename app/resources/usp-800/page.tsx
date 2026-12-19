import type { Metadata } from "next";
import Header from "@/components/Header";
import KitCTA from "@/components/KitCTA";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceStates from "@/components/ServiceStates";
import { SITE, abs } from "@/lib/site";

const PATH = "/resources/usp-800";
const TITLE = "USP 800: Hazardous Drug Handling Requirements, Checklist & Disposal (2026)";
const DESC = "USP <800> explained: who it applies to, the NIOSH hazardous drug list and assessment of risk, facility and engineering controls, PPE, receiving, compounding, cleaning, spills, training, and how hazardous drug waste must be disposed of. With a compliance checklist.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { type: "website", title: `${TITLE} — ${SITE.name}`, description: DESC, url: abs(PATH), images: [{ url: SITE.ogImage }] },
};

const faqs = [
  { q: "What is USP 800?", a: "USP General Chapter <800> is the standard for handling hazardous drugs in healthcare settings. It sets requirements for facilities, engineering controls, PPE, safe handling, and disposal to protect personnel, patients, and the environment from hazardous-drug exposure." },
  { q: "Does USP 800 cover waste disposal?", a: "Yes. Safe disposal of hazardous drug waste is part of USP 800. Trace-contaminated chemo materials and bulk or RCRA-hazardous drugs must be segregated and destroyed properly \u2014 which is exactly what our trace-chemo and RCRA services do." },
  { q: "How do I know which drugs are hazardous?", a: "USP 800 references the NIOSH list of hazardous drugs. Any drug on that list \u2014 many chemotherapy agents, plus certain hormones and other medications \u2014 must be handled as hazardous. We help you segregate the resulting waste correctly." },
  { q: "What\u2019s the difference between USP 800 and RCRA?", a: "USP 800 is a practice standard for safely handling hazardous drugs; RCRA is the EPA\u2019s hazardous-waste law. They overlap at disposal: some hazardous drugs are also RCRA-hazardous waste and must be manifested and destroyed at a permitted facility." },
  { q: "How does Easy Rx Cycle support USP 800 compliance?", a: "We handle the disposal side of your hazardous-drug program \u2014 segregating and destroying trace chemo and RCRA-hazardous drug waste at permitted facilities, and documenting it with Certificates of Destruction and manifests." },
  { q: "Who enforces USP 800?", a: "USP doesn\u2019t enforce its chapters. State boards of pharmacy enforce USP 800 where state law adopts it, and accrediting bodies and OSHA expect it as the standard of practice for worker safety." },
  { q: "Who does USP 800 apply to?", a: "Every healthcare entity and person that receives, stores, compounds, dispenses, administers or otherwise handles hazardous drugs: pharmacies, compounding pharmacies, hospitals, clinics, infusion centers, physician offices and veterinary practices." },
  { q: "What does USP 800 require for disposal of hazardous drug waste?", a: "All hazardous drug waste, including unused drugs and trace-contaminated PPE and materials, must be disposed of in compliance with applicable federal, state and local regulations, and the staff who remove it must be trained." },
  { q: "What is an assessment of risk under USP 800?", a: "For hazardous drugs that aren\u2019t HD APIs or antineoplastics that require manipulation, an entity may document an assessment of risk to use alternative containment strategies. It must be reviewed at least every 12 months." },
  { q: "How often must the hazardous drug list be reviewed?", a: "Each entity keeps its own list of the hazardous drugs it handles, based on the NIOSH list, and reviews it at least every 12 months and whenever a new drug or dosage form is added." }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", "@id": `${abs(PATH)}#service`, name: "Hazardous Drug Waste Disposal", serviceType: "USP 800 hazardous drug disposal support", description: DESC, provider: { "@id": `${SITE.url}/#organization` }, areaServed: { "@type": "Country", name: "United States" }, url: abs(PATH) },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const USP800_GUIDE = "<h2 id=\"what\">What is USP 800?</h2>\n<p>USP General Chapter &lt;800&gt;, <em>Hazardous Drugs&mdash;Handling in Healthcare Settings</em>, sets the standards for protecting healthcare workers, patients and the environment from exposure to hazardous drugs (HDs). It became official on December 1, 2019. It covers the whole life of a hazardous drug in your facility: receiving, storage, compounding, dispensing, administering, cleaning, spills and disposal.</p>\n\n<h2 id=\"who\">Who USP 800 applies to</h2>\n<p>Every person and entity that handles hazardous drugs: pharmacies and compounding pharmacies, 503B outsourcing facilities, hospitals, oncology and infusion centers, physician offices, clinics, home health and veterinary practices. USP itself doesn&rsquo;t enforce the chapter. State boards of pharmacy enforce it where state law adopts it, and accrediting bodies and OSHA treat it as the standard of practice for worker safety.</p>\n\n<h2 id=\"list\">The hazardous drug list and assessment of risk</h2>\n<ul>\n<li><strong>Your own HD list.</strong> Each entity keeps a list of the hazardous drugs it handles, based on the NIOSH List of Hazardous Drugs in Healthcare Settings, and reviews it at least every 12 months and whenever a new drug or dosage form arrives. See <a href=\"/blog/niosh-hazardous-drug-list-explained/\">the NIOSH list explained</a>.</li>\n<li><strong>Full containment</strong> is required for any HD active pharmaceutical ingredient and for antineoplastic HDs that require manipulation.</li>\n<li><strong>Assessment of risk.</strong> For other HDs and dosage forms, such as tablets that are only counted or packaged, you may document an assessment of risk and use alternative containment and work practices. Review it at least every 12 months.</li>\n</ul>\n\n<h2 id=\"requirements\">What USP 800 requires</h2>\n<div style=\"overflow-x:auto\"><table>\n<thead><tr><th>Area</th><th>Key requirements</th></tr></thead>\n<tbody>\n<tr><td><strong>Responsibility</strong></td><td>A designated person qualified to oversee HD handling, written SOPs, and a hazard communication program</td></tr>\n<tr><td><strong>Training</strong></td><td>Documented training before handling HDs, repeated at least every 12 months, including staff who remove HD waste</td></tr>\n<tr><td><strong>Receiving</strong></td><td>Unpack antineoplastic HDs in a neutral or negative-pressure area, wearing chemotherapy gloves, with a spill kit nearby</td></tr>\n<tr><td><strong>Storage</strong></td><td>Store antineoplastic HDs that require manipulation separately, in an externally vented, negative-pressure room</td></tr>\n<tr><td><strong>Compounding</strong></td><td>Compound HDs in a containment primary engineering control (C-PEC) inside a containment secondary engineering control (C-SEC), externally vented and negative pressure</td></tr>\n<tr><td><strong>PPE</strong></td><td>Chemotherapy gloves meeting ASTM D6978 (two pairs for compounding), gowns shown to resist HD permeation, and eye, face and respiratory protection where needed</td></tr>\n<tr><td><strong>Administration</strong></td><td>Closed-system drug-transfer devices (CSTDs) for antineoplastic HDs when the dosage form allows</td></tr>\n<tr><td><strong>Cleaning</strong></td><td>Deactivation, decontamination, cleaning and disinfection of HD areas and C-PECs, documented in logs</td></tr>\n<tr><td><strong>Spills</strong></td><td>Spill kits wherever HDs are handled, written spill procedures and trained staff</td></tr>\n<tr><td><strong>Medical surveillance</strong></td><td>A program for staff who handle HDs</td></tr>\n<tr><td><strong>Disposal</strong></td><td>All HD waste disposed of according to federal, state and local rules</td></tr>\n</tbody></table></div>\n\n<h2 id=\"disposal\">USP 800 hazardous drug waste disposal</h2>\n<p>USP &lt;800&gt; says all hazardous drug waste, including unused HDs and trace-contaminated PPE and other materials, must be disposed of in compliance with all applicable federal, state and local regulations. It doesn&rsquo;t create its own waste categories; EPA and your state do. In practice, most facilities sort HD waste three ways:</p>\n<ul>\n<li><strong>Trace HD waste (yellow):</strong> empty vials, syringes and IV sets, gloves, gowns, liners and routine C-PEC cleaning wipes. See <a href=\"/our-solutions/trace-chemotherapy-waste/\">trace chemo waste</a>.</li>\n<li><strong>Bulk and RCRA hazardous HD waste (black):</strong> partial vials, unused HDs, P- and U-listed drugs and spill cleanup. See <a href=\"/our-solutions/rcra-hazardous-pharmaceutical-waste/\">RCRA hazardous waste</a> and <a href=\"/blog/rcra-p-list-u-list-pharmaceuticals/\">the P- and U-lists</a>.</li>\n<li><strong>Controlled HDs</strong> (for example some hormones such as testosterone): DEA-compliant destruction with DEA records. See <a href=\"/our-solutions/controlled-substance-destruction/\">controlled substance destruction</a>.</li>\n</ul>\n<p>More detail: <a href=\"/blog/hazardous-drug-spill-and-c-pec-wipe-disposal/\">spill kit and C-PEC wipe disposal</a> and <a href=\"/blog/compounding-pharmacy-waste-disposal/\">compounding pharmacy waste disposal</a>.</p>\n\n<h2 id=\"checklist\">USP 800 compliance checklist</h2>\n<ul>\n<li>&#9744; Designated person named and SOPs written</li>\n<li>&#9744; HD list built from the NIOSH list and reviewed in the last 12 months</li>\n<li>&#9744; Assessments of risk documented for any alternative containment</li>\n<li>&#9744; Staff trained, including waste handlers, within the last 12 months</li>\n<li>&#9744; Receiving, storage and compounding areas meet negative-pressure and venting requirements</li>\n<li>&#9744; ASTM D6978 gloves and tested gowns stocked</li>\n<li>&#9744; CSTDs in use for antineoplastic administration where the dosage form allows</li>\n<li>&#9744; Deactivation, decontamination, cleaning and disinfection logged</li>\n<li>&#9744; Spill kits in place and spill procedures written</li>\n<li>&#9744; Medical surveillance program in place</li>\n<li>&#9744; Trace, hazardous and controlled HD waste sorted, destroyed and documented with Certificates of Destruction</li>\n</ul>\n";

const check = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="#33C089" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main">
        <section className="subhero">
          <div className="wrap">
            <Breadcrumbs items={[{ name: "Resources", href: "/resources/" }, { name: "USP 800" }]} />
            <span className="eyebrow">Compliance guide · USP &lt;800&gt;</span>
            <h1 className="ph1" dangerouslySetInnerHTML={{ __html: "USP &lt;800&gt;: hazardous drug handling, <span style=\"color:var(--teal)\">made practical.</span>" }} />
            <p className="lead" style={{ marginTop: "18px", maxWidth: "62ch" }} dangerouslySetInnerHTML={{ __html: "USP&nbsp;&lt;800&gt; sets the standard for safely handling hazardous drugs to protect healthcare workers, patients, and the environment. Here&rsquo;s what it requires, how it connects to your waste streams, and how proper disposal fits into a compliant program." }} />
            <div className="cta" style={{ display: "flex", gap: "13px", marginTop: "28px", flexWrap: "wrap" }}>
              <a className="btn btn-primary" href="/#quote">Get a quote <span className="ar">→</span></a>
              <a className="btn btn-ghost" href="tel:5019042929">Talk to a specialist</a>
            </div>
          </div>
        </section>
        <section className="sec" style={{ paddingTop: "clamp(24px,3vw,36px)", paddingBottom: "0" }}>
          <div className="wrap" style={{ maxWidth: "900px" }}><KitCTA cat="chemo" /></div>
        </section>

        <section className="sec" style={{ paddingTop: "clamp(48px,6vw,80px)" }}>
          <div className="wrap">
            <div className="shead"><span className="eyebrow">What&rsquo;s covered</span><h2 dangerouslySetInnerHTML={{ __html: "What USP 800 asks of you." }} /><p className="lead" dangerouslySetInnerHTML={{ __html: "The standard spans receiving, storage, compounding, PPE, and &mdash; critically &mdash; disposal." }} /></div>
            <ul className="covers">
              {["Hazardous drug (HD) identification", "PPE &amp; engineering controls", "Safe handling &amp; compounding", "Spill response", "Trace chemo waste disposal", "RCRA-hazardous drug disposal"].map((t) => (
                <li key={t}>{check}<span dangerouslySetInnerHTML={{ __html: t }} /></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: "clamp(48px,6vw,80px)" }}>
          <div className="wrap" style={{ maxWidth: "820px" }}>
            <div className="prose" dangerouslySetInnerHTML={{ __html: USP800_GUIDE }} />
          </div>
        </section>

        <section className="sec how" style={{ paddingTop: "clamp(48px,6vw,80px)" }}>
          <div className="wrap">
            <div className="shead"><span className="eyebrow">How it works</span><h2>How disposal fits your HD program.</h2></div>
            <div className="flow">
              <div className="step"><div className="n">1</div><h4>Identify HDs</h4><p>Know which drugs on your list are hazardous under the NIOSH list referenced by USP 800.</p></div>
              <div className="step"><div className="n">2</div><h4>Segregate waste</h4><p>Trace chemo to yellow containers; bulk and P-listed HDs to RCRA-hazardous.</p></div>
              <div className="step"><div className="n">3</div><h4>Compliant destruction</h4><p>Trace chemo incinerated; RCRA-hazardous manifested to a permitted facility.</p></div>
              <div className="step"><div className="n">4</div><h4>Document it</h4><p>Certificate of Destruction and manifests support your HD safety program records.</p></div>
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: "clamp(48px,6vw,80px)" }}>
          <div className="wrap">
            <div className="why4">
              <div className="why"><div className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2l7 3v6c0 4.4-3 8.3-7 9-4-.7-7-4.6-7-9V5l7-3z" stroke="#005770" strokeWidth="1.7" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" stroke="#33C089" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg></div><h4>Protects your staff</h4><p>Correct HD waste handling is a core part of worker protection under USP 800.</p></div>
              <div className="why"><div className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="18" rx="2" stroke="#005770" strokeWidth="1.7" /><path d="M8 9h8M8 13h8" stroke="#8aa6ac" strokeWidth="1.5" strokeLinecap="round" /><path d="M14.5 17l1.6 1.6 3-3.2" stroke="#33C089" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg></div><h4>Right stream, right process</h4><p>We separate trace chemo from bulk/RCRA-hazardous so each is destroyed correctly.</p></div>
              <div className="why"><div className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#005770" strokeWidth="1.7" /><path d="M3 12h18M12 3c2.6 2.6 2.6 15 0 18M12 3c-2.6 2.6-2.6 15 0 18" stroke="#005770" strokeWidth="1.4" /></svg></div><h4>Permitted destruction</h4><p>Incineration and manifested hazardous disposal at permitted facilities.</p></div>
              <div className="why"><div className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="18" rx="2" stroke="#005770" strokeWidth="1.7" /><path d="M8 8h8M8 12h5" stroke="#8aa6ac" strokeWidth="1.5" strokeLinecap="round" /><path d="M13.5 17l1.7 1.7 3.3-3.4" stroke="#33C089" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg></div><h4>Documented</h4><p>Certificates and manifests archived to support audits and inspections.</p></div>
            </div>
          </div>
        </section>

        <section className="sec how" style={{ paddingTop: "clamp(48px,6vw,80px)" }}>
          <div className="wrap">
            <div className="shead"><span className="eyebrow">Who we serve</span><h2>For anyone handling hazardous drugs.</h2></div>
            <div className="pills">
              <a className="pill" href="/who-we-serve/oncology-infusion/" key="Oncology clinics" dangerouslySetInnerHTML={{ __html: "Oncology clinics" }} />
              <a className="pill" href="/who-we-serve/oncology-infusion/" key="Infusion centers" dangerouslySetInnerHTML={{ __html: "Infusion centers" }} />
              <a className="pill" href="/who-we-serve/compounding-pharmacy/" key="Compounding pharmacies" dangerouslySetInnerHTML={{ __html: "Compounding pharmacies" }} />
              <a className="pill" href="/who-we-serve/503b-pharmacy/" key="503B outsourcing facilities" dangerouslySetInnerHTML={{ __html: "503B outsourcing facilities" }} />
              <span className="pill" key="Hospitals &amp; health systems" dangerouslySetInnerHTML={{ __html: "Hospitals &amp; health systems" }} />
              <a className="pill" href="/who-we-serve/asc/" key="Surgery centers" dangerouslySetInnerHTML={{ __html: "Surgery centers" }} />
              <a className="pill" href="/who-we-serve/retail-pharmacy/" key="Retail pharmacies" dangerouslySetInnerHTML={{ __html: "Retail pharmacies" }} />
              <a className="pill" href="/who-we-serve/veterinary/" key="Veterinary oncology" dangerouslySetInnerHTML={{ __html: "Veterinary oncology" }} />
              <a className="pill" href="/who-we-serve/research-labs/" key="Research labs" dangerouslySetInnerHTML={{ __html: "Research labs" }} />
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: "clamp(48px,6vw,80px)" }}>
          <div className="wrap">
            <div className="shead"><span className="eyebrow">Learn more</span><h2>Related solutions &amp; guides.</h2></div>
            <div className="grid8" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
              <a className="svc" href="/our-solutions/trace-chemotherapy-waste/"><h4 dangerouslySetInnerHTML={{ __html: "Trace chemo waste" }} /><p dangerouslySetInnerHTML={{ __html: "Yellow-container trace chemotherapy disposal." }} /></a>
              <a className="svc" href="/our-solutions/rcra-hazardous-pharmaceutical-waste/"><h4 dangerouslySetInnerHTML={{ __html: "RCRA hazardous waste" }} /><p dangerouslySetInnerHTML={{ __html: "P-, U-, and D-listed hazardous drug disposal." }} /></a>
              <a className="svc" href="/our-solutions/pharmaceutical-waste-disposal/"><h4 dangerouslySetInnerHTML={{ __html: "Pharmaceutical waste" }} /><p dangerouslySetInnerHTML={{ __html: "Non-hazardous medication disposal." }} /></a>
              <a className="svc" href="/blog/hazardous-drug-spill-and-c-pec-wipe-disposal/"><h4 dangerouslySetInnerHTML={{ __html: "Spill kits &amp; C-PEC wipes" }} /><p dangerouslySetInnerHTML={{ __html: "Trace vs. hazardous: where they go." }} /></a>
              <a className="svc" href="/blog/niosh-hazardous-drug-list-explained/"><h4 dangerouslySetInnerHTML={{ __html: "The NIOSH hazardous drug list" }} /><p dangerouslySetInnerHTML={{ __html: "How the list and its groups work." }} /></a>
              <a className="svc" href="/blog/compounding-pharmacy-waste-disposal/"><h4 dangerouslySetInnerHTML={{ __html: "Compounding pharmacy waste" }} /><p dangerouslySetInnerHTML={{ __html: "Every compounding waste stream, explained." }} /></a>
              <a className="svc" href="/blog/usp-797-cleanroom-waste-disposal/"><h4 dangerouslySetInnerHTML={{ __html: "USP 797 cleanroom waste" }} /><p dangerouslySetInnerHTML={{ __html: "What goes in the trash and what doesn&rsquo;t." }} /></a>
              <a className="svc" href="/blog/rcra-p-list-u-list-pharmaceuticals/"><h4 dangerouslySetInnerHTML={{ __html: "P- and U-listed drugs" }} /><p dangerouslySetInnerHTML={{ __html: "Which drugs are RCRA hazardous waste." }} /></a>
              <a className="svc" href="/blog/usp-800-guide/"><h4 dangerouslySetInnerHTML={{ __html: "USP 800 in depth" }} /><p dangerouslySetInnerHTML={{ __html: "The complete handling guide." }} /></a>
            </div>
          </div>
        </section>

        <section className="sec how" style={{ paddingTop: "clamp(48px,6vw,80px)" }}>
          <div className="wrap" style={{ maxWidth: "820px" }}>
            <div className="shead"><span className="eyebrow">FAQ</span><h2>USP 800 questions.</h2></div>
            <div className="faq" style={{ marginTop: "30px" }}>
              {faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
            </div>
          </div>
        </section>

        <ServiceStates service="usp-800" label="Usp 800" />

        <section className="sec" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <div className="finalcta">
              <div>
                <h2>Close the loop on hazardous drugs.</h2>
                <p>Get a quote for compliant trace-chemo and RCRA-hazardous drug disposal &mdash; the disposal piece of USP 800, handled.</p>
                <div style={{ marginTop: "14px", fontFamily: "Poppins", fontWeight: 600 }}>Talk to a specialist · 501-904-2929</div>
              </div>
              <div className="b">
                <a className="btn btn-onteal" href="/#quote">Get a quote <span className="ar">→</span></a>
                <a className="btn btn-outline-w" href="/capabilities/">See our credentials</a>
              </div>
            </div>
          </div>
        </section>
        <section className="sec" style={{ paddingTop: "clamp(24px,3vw,36px)", paddingBottom: "0" }}>
          <div className="wrap" style={{ maxWidth: "900px" }}><KitCTA cat="chemo" place="end" /></div>
        </section>
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
