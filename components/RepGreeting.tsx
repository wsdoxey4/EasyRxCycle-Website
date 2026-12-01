"use client";
import { useEffect, useState } from "react";

// Business-card landing (/connect/?rep=<key>): names the person whose card was scanned. Keys match REPS in
// functions/api/event-lead.js.
const REPS: Record<string, { name: string; title: string }> = {
  rick: { name: "Rick Dovers", title: "Vice President, Sales & Operations" },
  chuck: { name: "Chuck Miller", title: "Vice President of Systems and Logistics" },
  william: { name: "William Doxey", title: "Chief Operating Officer" },
};

export default function RepGreeting() {
  const [rep, setRep] = useState<{ name: string; title: string } | null>(null);
  useEffect(() => { setRep(REPS[(new URLSearchParams(window.location.search).get("rep") || "").toLowerCase()] || null); }, []);
  return <span className="eyebrow">{rep ? `From ${rep.name} · ${rep.title}` : "Easy Rx Cycle"}</span>;
}
