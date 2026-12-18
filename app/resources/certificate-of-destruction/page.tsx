import type { Metadata } from "next";
import Header from "@/components/Header";
import KitCTA from "@/components/KitCTA";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceStates from "@/components/ServiceStates";
import { SITE, abs } from "@/lib/site";
import { fromPrice, money, BY_SKU } from "@/lib/shop";

// Rebuilt 2026-12-18 as a full guide (was ~300 words, ranking ~58). Prices read from the catalog.
const CTL_FROM = money(fromPrice("controlled"));
const PHARMA_FROM = money(fromPrice("pharma"));
const SHARPS_FROM = money(fromPrice("sharps"));
const P = (sku: string) => money(BY_SKU[sku].cents);

const PATH = "/resources/certificate-of-destruction";
const TITLE = "Certificate of Destruction: What It Is, What It Must Include (+ Sample)";
const DESC = "What a Certificate of Destruction (COD) is, what it must include, who can issue one, how long to keep it, and how it differs from DEA Form 41 and a waste manifest. See a sample COD for controlled substances, medications and medical waste.";

export const metadata: Metadata = {
  title: TITLE, description: DESC, alternates: { canonical: PATH },
  openGraph: { type: "article", title: TITLE, description: DESC, url: abs(PATH), images: [{ url: abs("/images/training/forms/cod-controlled.jpg") }] },
};

const faqs = [
  { q: "What is a Certificate of Destruction?", a: "A Certificate of Destruction (COD) is a document issued by the company that destroyed your material. It records what was destroyed, how much, how, when, where and by whom, and it's your proof that the material was disposed of properly." },
  { q: "What should a Certificate of Destruction include?", a: "Your facility's name, a certificate or reference number, a description and quantity of what was destroyed, the destruction method, the date and location, the destruction company and its authority (such as DEA registration for controlled substances), and a signature." },
  { q: "Can I make my own Certificate of Destruction from a template?", a: "Not for drugs or medical waste. A COD is proof that a third party received and destroyed the material, so it has to come from the company that destroyed it. A form you fill out yourself doesn't prove anything to an inspector." },
  { q: "How long should I keep a Certificate of Destruction?", a: "Keep it with the related records. For controlled substances, DEA requires records for at least two years. EPA requires hazardous waste manifests for at least three years. Many facilities keep CODs longer, and some states require it." },
  { q: "Is a Certificate of Destruction the same as DEA Form 41?", a: "No. DEA Form 41 is the DEA record of controlled substance destruction, completed by the registrant that destroys them. A COD is the destruction company's certificate to you. For controlled substances you want both, and when you use Easy Rx Cycle we handle the DEA paperwork." },
  { q: "Do I get a Certificate of Destruction with every order?", a: "Yes. Every Easy Rx Cycle order, for every waste stream, comes with a Certificate of Destruction." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${abs(PATH)}#article`, headline: TITLE, description: DESC, author: { "@type": "Person", name: "William Doxey", url: abs("/author/william-doxey") }, publisher: { "@id": `${SITE.url}/#organization` }, datePublished: "2026-08-01", dateModified: "2026-12-18", mainEntityOfPage: abs(PATH), image: abs("/images/training/forms/cod-controlled.jpg") },
    { "@type": "FAQPage", "@id": `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const H = (s: string) => ({ __html: s });
const SAMPLES: [string, string][] = [
  ["cod-controlled", "Controlled substances"], ["cod-pharmaceutical", "Pharmaceutical waste"], ["cod-sharps", "Sharps"],
  ["cod-biohazard", "Biohazard"], ["cod-rcra", "RCRA hazardous"], ["cod-trace-chemo", "Trace chemo"],
];

function BuyBox() {
  const opts: [string, string, string][] = [
    ["ERX-CTL-C05-EA", "Controlled kit, 5 items", "controlled"],
    ["ERX-PHW-02G-EA", "Pharmaceutical kit, 2 gallon", "pharma"],
    ["ERX-SHP-01QT-EA", "Sharps kit, 1 quart", "sharps"],
  ];
  return (
    <div className="kitcta kitcta-top" style={{ margin: "26px 0" }}>
      <div className="kitcta-txt">
        <span className="kitcta-eye">Get a Certificate of Destruction</span>
        <b>Order a kit. The COD comes with it.</b>
        <p>Pack it, ship it back prepaid, and we email your Certificate of Destruction. For controlled substances we handle all of the DEA paperwork.</p>
      </div>
      <div className="kitcta-act" style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "stretch" }}>
        {opts.map(([sku, label, kit]) => (
          <a key={sku} className="btn btn-primary" href={`/shop/?cart=${sku}:1`} data-cta="inline_add_to_cart" data-kit={kit}>{label} &middot; {P(sku)}</a>
        ))}
        <a href="/shop/" data-cta="inline_see_sizes" style={{ textAlign: "center", fontSize: "14px" }}>See all kits &rarr;</a>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main">
        <section className="sec" style={{ paddingTop: "clamp(30px,4vw,52px)", paddingBottom: "0" }}>
          <div className="blogwrap">
            <article className="article">
              <Breadcrumbs items={[{ name: "Resources", href: "/resources/" }, { name: "Certificate of Destruction" }]} />
              <span className="eyebrow">Proof of Destruction</span>
              <h1 className="ph1">Certificate of Destruction: What It Is and What It Must Include</h1>
              <p className="article-lead">A Certificate of Destruction (COD) is the document that proves your expired drugs, controlled substances or medical waste were actually destroyed. It&rsquo;s what an inspector, auditor or surveyor asks for. Here&rsquo;s what a real one includes, who can issue it, how long to keep it, and a sample.</p>

              <KitCTA cat="controlled" />
              <div className="prose">
                <div className="tocbox">
                  <h4>In this guide</h4>
                  <ol>
                    <li><a href="#what">What a Certificate of Destruction is</a></li>
                    <li><a href="#includes">What it must include</a></li>
                    <li><a href="#sample">Sample certificates</a></li>
                    <li><a href="#template">Looking for a template?</a></li>
                    <li><a href="#vs">COD vs. DEA Form 41 vs. manifest</a></li>
                    <li><a href="#keep">How long to keep it</a></li>
                    <li><a href="#get">How to get one</a></li>
                  </ol>
                </div>

                <h2 id="what">What a Certificate of Destruction is</h2>
                <p>A Certificate of Destruction is issued by the company that destroyed your material, after it&rsquo;s destroyed. It ties a specific shipment from your facility to a specific destruction event, so you can show where the material went and that it can&rsquo;t come back.</p>
                <p>CODs are used in several industries. Shredding companies issue them for documents and hard drives, and some states use the term for scrapped vehicle titles. This guide covers the healthcare kind: <strong>controlled substances, expired and unused medications, hazardous drugs, sharps and medical waste.</strong></p>
                <p>For those, a COD matters because the material is regulated. Expired controlled substances that leave your safe without proof of destruction look like diversion. Medications thrown in the trash or poured down a drain can be an environmental violation. The COD is how you show neither happened.</p>

                <h2 id="includes">What it must include</h2>
                <p>A defensible Certificate of Destruction identifies, at minimum:</p>
                <ul>
                  <li><strong>Your facility:</strong> name and address, and for controlled substances your DEA registration number.</li>
                  <li><strong>A unique certificate or reference number</strong> that ties it to your shipment.</li>
                  <li><strong>What was destroyed:</strong> a description and quantity. For controlled substances, each drug itemized with strength, form, NDC and quantity.</li>
                  <li><strong>How it was destroyed:</strong> the method, such as incineration to a non-retrievable state.</li>
                  <li><strong>When and where:</strong> the destruction date and location.</li>
                  <li><strong>Who:</strong> the destruction company, its authority (DEA registration for controlled substances), the witnesses where required, and an authorized signature.</li>
                </ul>
                <p>If a certificate just says &ldquo;materials destroyed&rdquo; with no quantity, method or date, it won&rsquo;t hold up well in an inspection.</p>

                <h2 id="sample">Sample certificates</h2>
                <p dangerouslySetInnerHTML={H("These are sample Certificates of Destruction like the ones we issue on every order, one for each waste stream. You can also <a href=\"/resources/sample-certificate-of-destruction/\">download a sample COD as a PDF</a>.")} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: "14px", margin: "18px 0" }}>
                  {SAMPLES.map(([f, label]) => (
                    <a key={f} href={`/images/training/forms/${f}.jpg`} target="_blank" rel="noopener" style={{ textDecoration: "none" }}>
                      <img src={`/images/training/forms/${f}.jpg`} alt={`Sample Certificate of Destruction: ${label}`} width={850} height={1100} loading="lazy" style={{ width: "100%", height: "auto", border: "1px solid var(--line, #dfe7e8)", borderRadius: "8px" }} />
                      <span style={{ display: "block", fontSize: "14px", marginTop: "6px", textAlign: "center" }}>{label}</span>
                    </a>
                  ))}
                </div>

                <h2 id="template">Looking for a certificate of destruction template?</h2>
                <p>For drugs and medical waste, a template you fill out yourself isn&rsquo;t a Certificate of Destruction. The whole point of a COD is that a third party received the material and destroyed it. Only the company that did the destruction can issue one.</p>
                <p dangerouslySetInnerHTML={H("What you <em>can</em> keep yourself is the record of what left your shelf before it shipped. Our free <a href=\"/blog/medication-destruction-record/\">medication destruction record</a> and <a href=\"/blog/controlled-substance-log-template/\">controlled substance log</a> templates do that, and the COD closes the loop when it arrives.")} />

                <BuyBox />

                <h2 id="vs">COD vs. DEA Form 41 vs. manifest</h2>
                <div style={{ overflowX: "auto" }}>
                  <table>
                    <thead><tr><th>Document</th><th>What it is</th><th>Who issues it</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Certificate of Destruction</strong></td><td>Proof your material was destroyed: what, how much, how, when</td><td>The destruction company, to you</td></tr>
                      <tr><td><a href="/blog/dea-form-41-requirements-and-pdf/"><strong>DEA Form 41</strong></a></td><td>The DEA record of controlled substance destruction</td><td>The registrant that destroys the controlled substances</td></tr>
                      <tr><td><strong>Waste manifest / shipping papers</strong></td><td>Tracks waste from your facility to the treatment site</td><td>Prepared for each shipment of regulated or hazardous waste</td></tr>
                    </tbody>
                  </table>
                </div>
                <p>For controlled substances you want the COD and the DEA destruction record. When you ship them to Easy Rx Cycle, <strong>we handle all of the DEA paperwork</strong>, and you get the COD for your files.</p>

                <h2 id="keep">How long to keep it</h2>
                <ul>
                  <li><strong>Controlled substances:</strong> at least two years under DEA rules, with your other controlled substance records.</li>
                  <li><strong>RCRA hazardous pharmaceutical waste:</strong> manifests at least three years under EPA rules.</li>
                  <li><strong>Medical waste:</strong> as your state requires. Many states set three years.</li>
                </ul>
                <p dangerouslySetInnerHTML={H("Many facilities keep CODs longer, in one folder per year. Every Easy Rx Cycle COD is also kept on file, so you can ask for a copy any time. It&rsquo;s one of the first things to have ready for a <a href=\"/blog/dea-inspection-checklist/\">DEA inspection</a>.")} />

                <h2 id="get">How to get one</h2>
                <ol>
                  <li><strong>Order the kit</strong> for what you need to get rid of: <a href="/shop/controlled-substance-mail-back-kit/">controlled substances</a> (from {CTL_FROM}), <a href="/shop/pharmaceutical-waste-mail-back-kit/">non-controlled medications</a> (from {PHARMA_FROM}) or <a href="/shop/sharps-mail-back-kit/">sharps</a> (from {SHARPS_FROM}).</li>
                  <li><strong>Pack it and ship it back</strong> with the prepaid label.</li>
                  <li><strong>We destroy it</strong> and email your Certificate of Destruction. For controlled substances, we handle all of the DEA paperwork.</li>
                </ol>
                <p dangerouslySetInnerHTML={H("Larger clean-outs, multiple sites or pickups: <a href=\"/get-a-quote/\">get a same-day quote</a>.")} />

                <KitCTA cat="controlled" place="end" />
                <div className="postcta">
                  <h3>A Certificate of Destruction on every order.</h3>
                  <p>{`Controlled substance kits from ${CTL_FROM}, medications from ${PHARMA_FROM}, sharps from ${SHARPS_FROM}. Prepaid both ways, no contract.`}</p>
                  <div className="b">
                    <a className="btn btn-primary" href="/shop/">Shop all kits <span className="ar">→</span></a>
                    <a className="btn btn-outline-w" href="/get-a-quote/">Get a quote</a>
                  </div>
                </div>

                <div className="postfaq">
                  <h2>Frequently asked questions</h2>
                  <div className="faq" style={{ marginTop: "18px" }}>
                    {faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
                  </div>
                </div>
                <p style={{ fontSize: "14px", color: "var(--slate)" }}>This guide is general information, not legal advice. Federal and state recordkeeping rules change; check the current rules for your situation.</p>
              </div>
            </article>
          </div>
        </section>
        <ServiceStates service="certificate-of-destruction" label="Certificate Of Destruction" />
        <div style={{ height: "clamp(40px,6vw,72px)" }} />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
