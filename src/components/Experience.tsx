"use client";

import { motion } from "framer-motion";
import { fadeUp, VIEWPORT } from "@/lib/motion";

type Entry = {
  type: "work" | "education";
  period: string;
  bullets: string[];
  tags: string[];
  title: string;
  subtitle: string;
  meta?: string;
};

const experience: Entry[] = [
  {
    type: "work",
    title: "Logistics Intern",
    subtitle: "TATA HITACHI – SS Excavation & Solution LLP",
    meta: "India",
    period: "Oct – Dec 2024",
    bullets: [
      "Improved inventory accuracy by 12% through exception-based reporting and structured material consumption analysis.",
      "Automated daily stock reporting in Google Sheets and ERP, eliminating 5 hours of manual work per week.",
      "Coordinated cross-functional communication between procurement, warehouse, and operations.",
      "Analysed material flow data and developed process improvement recommendations adopted by the procurement team.",
    ],
    tags: ["Inbound Logistics", "ERP", "Google Sheets", "Procurement", "Process Optimization"],
  },
  {
    type: "work",
    title: "Operations Intern",
    subtitle: "Web Recruitment",
    meta: "India",
    period: "Mar – Apr 2022",
    bullets: ["Supported operational process improvements and developed early experience in structured data management and team coordination."],
    tags: ["Operations", "Data Management"],
  },
];

const education: Entry[] = [
  {
    type: "education",
    title: "M.Sc. International Logistics & Supply Chain Management",
    subtitle: "International School of Management (ISM), Hamburg",
    period: "Oct 2025 – Present",
    bullets: [
      "Focus: Logistics 4.0, Quantitative Methods, Strategic Supply Chain Management",
      "Mandatory internship (Pflichtpraktikum) integrated into programme",
    ],
    tags: ["SCM", "Logistics 4.0", "Quantitative Methods"],
  },
  {
    type: "education",
    title: "Graduate Certificate – Global Business Management",
    subtitle: "Golden Gate University",
    period: "Jan – Jul 2025",
    bullets: ["GPA: 3.00"],
    tags: ["Global Business", "Management"],
  },
  {
    type: "education",
    title: "B.Tech Computer Science (First Class)",
    subtitle: "Savitribai Phule Pune University, India",
    period: "2019 – 2023",
    bullets: [],
    tags: ["Computer Science", "Software Engineering"],
  },
];

function TimelineCard({ entry, index }: { entry: Entry; index: number }) {
  const isWork = entry.type === "work";
  return (
    <motion.div
      variants={fadeUp(index * 0.09)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className="md:pl-10 relative"
    >
      <div className={`absolute left-0 top-2 w-6 h-6 rounded-full border-2 hidden md:flex items-center justify-center ${isWork ? "border-primary-500 bg-primary-500/10" : "border-neutral-600 bg-neutral-800"}`}>
        <div className={`w-2 h-2 rounded-full ${isWork ? "bg-primary-500" : "bg-neutral-500"}`} />
      </div>

      <div className="glass glass-hover rounded-lg p-6 transition-colors duration-200">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
          <div>
            <h3 className="text-base font-semibold text-neutral-100">{entry.title}</h3>
            <p className="text-sm text-neutral-500">{entry.subtitle}{entry.meta ? ` · ${entry.meta}` : ""}</p>
          </div>
          <span className="text-xs font-medium text-neutral-600 shrink-0 mt-0.5">{entry.period}</span>
        </div>
        {entry.bullets.length > 0 && (
          <ul className="text-sm text-neutral-400 leading-relaxed mb-4 space-y-1.5 list-disc list-inside">
            {entry.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        )}
        <div className="flex flex-wrap gap-1.5">
          {entry.tags.map((tag) => (
            <span key={tag} className={`px-2 py-0.5 rounded text-xs font-medium border ${isWork ? "bg-primary-500/10 text-primary-400 border-primary-500/20" : "bg-white/5 text-neutral-500 border-white/8"}`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Section({ label, heading, entries }: { label: string; heading: string; entries: Entry[] }) {
  return (
    <div className="mb-16 last:mb-0">
      <motion.p variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
        className="text-xs font-semibold uppercase tracking-widest text-primary-500 mb-3">
        {label}
      </motion.p>
      <motion.h2 variants={fadeUp(0.07)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
        className="text-2xl md:text-[2rem] font-bold text-neutral-100 tracking-tight mb-10">
        {heading}
      </motion.h2>
      <div className="relative">
        <div className="absolute left-3 top-2 bottom-2 w-px bg-white/8 hidden md:block" />
        <div className="space-y-8">
          {entries.map((entry, i) => (
            <TimelineCard key={`${entry.title}-${i}`} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 section-padding" style={{ background: "#0f0f0f" }}>
      <div className="max-content">
        <Section label="Experience" heading="Where I've worked" entries={experience} />
        <Section label="Education" heading="Academic background" entries={education} />
      </div>
    </section>
  );
}
