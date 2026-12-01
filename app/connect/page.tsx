import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import Reveal from "@/components/Reveal";
import TrustBar from "@/components/TrustBar";
import TradeShowForm from "@/components/TradeShowForm";
import RepGreeting from "@/components/RepGreeting";

// Evergreen business-card page. Each card's QR is /rep/<key> (public/_redirects) → /connect/?rep=<key>; the form
// (show="card") gives that person's permanent code (RICK10 / CHUCK10 / WILLIAM10) and the lead + order are theirs.
export const metadata: Metadata = {
  title: "10% Off Your First Order | Easy Rx Cycle",
  description: "Thanks for connecting with Easy Rx Cycle. Get 10% off your first order of prepaid mail-back destruction kits.",
  alternates: { canonical: "/connect" },
  robots: { index: false, follow: true },
};

const check = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="#33C089" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const covers = [
  "Controlled substances: non-retrievable destruction, Schedules II–V",
  "Sharps, biohazard and regulated medical waste",
  "Non-hazardous and RCRA hazardous pharmaceutical waste",
  "Trace chemotherapy waste",
  "Multi-site programs: kits and schedules for every location",
  "A Certificate of Destruction on every order",
];

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="subhero">
          <div className="wrap">
            <RepGreeting />
            <h1 className="ph1">Thanks for connecting &mdash; <span style={{ color: "var(--teal)" }}>10% off your first order.</span></h1>
            <p className="lead" style={{ marginTop: "18px", maxWidth: "62ch" }}>
              DEA-registered destruction with prepaid mail-back kits. We handle the paperwork and email a Certificate of Destruction. No pickups, no contracts.
            </p>
          </div>
        </section>

        <section id="offer" className="sec how" style={{ paddingTop: "clamp(40px,5vw,64px)" }}>
          <div className="wrap" style={{ maxWidth: 820 }}>
            <div className="shead">
              <span className="eyebrow">Your offer</span>
              <h2>Get your code in seconds.</h2>
              <p className="lead">Drop your details and we&rsquo;ll email your code right now &mdash; 10% off your first order, one time.</p>
            </div>
            <div style={{ marginTop: 22, maxWidth: 480 }}>
              <TradeShowForm show="card" showName="Business card" />
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: "clamp(48px,6vw,80px)" }}>
          <div className="wrap">
            <div className="shead">
              <span className="eyebrow">What we destroy</span>
              <h2>One DEA-registered vendor for every regulated stream.</h2>
            </div>
            <ul className="covers">
              {covers.map((c) => (<li key={c}>{check}<span>{c}</span></li>))}
            </ul>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: "clamp(30px,4.5vw,52px)", paddingBottom: "clamp(20px,3vw,32px)" }}>
          <div className="wrap"><TrustBar heading="Compliant, documented, certified" /></div>
        </section>
      </main>
      <MobileCTA primary={{ label: "Get 10% off", href: "#offer" }} secondary={{ label: "Shop a kit", href: "/shop/" }} />
      <Footer />
      <Reveal />
    </>
  );
}
