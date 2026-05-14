"use client";

import { motion } from "framer-motion";
import { fadeUp, scaleUp, VIEWPORT } from "@/lib/motion";

const highlights = [
  { stat: "12%",      label: "Inventory accuracy improvement", context: "at Tata Hitachi through exception-based reporting" },
  { stat: "5 hrs/wk", label: "Manual work eliminated",         context: "by automating stock reporting in Google Sheets & ERP" },
  { stat: "500+",     label: "Job postings analysed",          context: "across Hamburg & Berlin to map logistics skills demand" },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 section-padding" style={{ background: "#0a0a0a" }}>
      <div className="max-content">
        <motion.p variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
          className="text-xs font-semibold uppercase tracking-widest text-primary-500 mb-3 text-center">
          By the numbers
        </motion.p>
        <motion.h2 variants={fadeUp(0.07)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
          className="text-2xl md:text-[2rem] font-bold text-neutral-100 tracking-tight mb-12 text-center">
          Impact at a glance
        </motion.h2>

        <div className="grid sm:grid-cols-3 gap-6">
          {highlights.map((h, i) => (
            <motion.div key={h.stat} variants={scaleUp(i * 0.1)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
              className="flex flex-col items-center text-center glass glass-hover rounded-lg p-8 transition-colors duration-200">
              <span className="text-4xl font-bold text-primary-400 tracking-tight mb-2">{h.stat}</span>
              <p className="text-sm font-semibold text-neutral-200 mb-1">{h.label}</p>
              <p className="text-xs text-neutral-500 leading-relaxed">{h.context}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
