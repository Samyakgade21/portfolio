"use client";

import { motion } from "framer-motion";
import { fadeUp, VIEWPORT } from "@/lib/motion";

const skillGroups = [
  {
    category: "Supply Chain & Logistics",
    items: ["Process Optimization", "KPI Reporting", "Procurement", "Inbound Logistics", "Cross-functional Coordination"],
  },
  {
    category: "Analysis & Reporting",
    items: ["MS Excel (Pivot, VLOOKUP)", "Power BI", "Google Sheets Automation", "ERP Systems", "Data Visualization"],
  },
  {
    category: "Programming & Tools",
    items: ["Python", "SQL", "Web Scraping", "Automation", "C++"],
  },
  {
    category: "Languages",
    items: ["English (Fluent)", "German (A1–A2, learning)", "Hindi", "Marathi"],
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 section-padding" style={{ background: "#0f0f0f" }}>
      <div className="max-content">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Bio */}
          <div>
            <motion.p
              variants={fadeUp(0)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="text-xs font-semibold uppercase tracking-widest text-primary-500 mb-3"
            >
              About me
            </motion.p>
            <motion.h2
              variants={fadeUp(0.07)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="text-2xl md:text-[2rem] font-bold text-neutral-100 tracking-tight mb-6"
            >
              Where logistics meets technology
            </motion.h2>

            <motion.div
              variants={fadeUp(0.14)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="space-y-4 text-neutral-400 leading-relaxed"
            >
              <p>
                I&apos;m Samyak Gade, a supply chain and technology professional based in Hamburg, Germany.
                I hold a <strong className="text-neutral-200">B.Tech in Computer Science</strong> from
                Savitribai Phule Pune University (First Class, 2023) and am currently a{" "}
                <strong className="text-neutral-200">
                  Master&apos;s student in International Logistics &amp; SCM
                </strong>{" "}
                at ISM Hamburg.
              </p>
              <p>
                My edge is combining operational supply chain experience with hands-on programming skills.
                At Tata Hitachi, I improved inventory accuracy by 12% through exception-based reporting
                and automated 5 hours of weekly manual work using Google Sheets and ERP integrations.
              </p>
              <p>
                I&apos;m drawn to roles where data and logistics intersect — automation tools,
                market analysis, or procurement workflows. Outside work, I follow aviation logistics
                and supply chain digitalization closely.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp(0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="mt-8"
            >
              <a
                href="mailto:samgade01@gmail.com"
                className="inline-flex items-center h-9 px-4 rounded text-sm font-medium bg-primary-500/10 text-primary-400 border border-primary-500/20 hover:bg-primary-500/20 transition-colors"
              >
                samgade01@gmail.com
              </a>
            </motion.div>
          </div>

          {/* Skills — glass cards */}
          <div id="skills" className="space-y-5">
            {skillGroups.map((group, i) => (
              <motion.div
                key={group.category}
                variants={fadeUp(i * 0.07)}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="glass glass-hover rounded-lg p-5 transition-colors duration-200"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-3">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-neutral-300 border border-white/8"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
