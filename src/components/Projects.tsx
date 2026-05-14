"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { LUXURY_EASE, VIEWPORT, fadeUp } from "@/lib/motion";

type Project = {
  title: string;
  description: string;
  tags: string[];
  github: string | null;
  live: string | null;
  featured?: boolean;
};

const logisticsProjects: Project[] = [
  {
    title: "German Dropshipping Market Analysis",
    description:
      "Data-driven analysis of the German Shopify dropshipping market. Mapped product demand patterns, supplier lead times, and margin structures. Reporting dashboard in Google Sheets surfaces actionable KPIs for market entry decisions.",
    tags: ["Market Research", "Google Sheets", "Data Analysis", "E-Commerce", "Germany"],
    github: null,
    live: null,
    featured: true,
  },
  {
    title: "Logistics Job Market Analysis — Hamburg & Berlin",
    description:
      "Python/SQL analysis of 500+ supply chain job postings across Hamburg and Berlin. Identified skills demand patterns across aviation, automotive, and shipping sectors.",
    tags: ["Python", "SQL", "Labour Market", "Supply Chain", "Data Viz"],
    github: "https://github.com/samyakgade",
    live: null,
  },
];

const technicalProjects: Project[] = [
  {
    title: "AI Job Application Automator",
    description:
      "Automation tool that streamlines the job application workflow. Scrapes relevant postings, matches requirements to a candidate profile, and auto-fills application forms.",
    tags: ["Python", "Web Scraping", "Automation", "AI", "Selenium"],
    github: "https://github.com/samyakgade",
    live: null,
    featured: true,
  },
];

// Scroll-driven entrance — cards scale + slide in as they reach center
function ScrollDrivenCard({ project }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "center 58%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [52, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <motion.article
      ref={ref}
      style={{ scale, y, opacity }}
      className="flex flex-col rounded-lg glass glass-hover p-6 transition-colors duration-200 origin-bottom"
    >
      {project.featured && (
        <span className="self-start mb-4 px-2 py-0.5 rounded-full text-xs font-semibold bg-primary-500/15 text-primary-400 border border-primary-500/25">
          Featured
        </span>
      )}
      <h3 className="text-base font-semibold text-neutral-100 mb-2">{project.title}</h3>
      <p className="text-sm text-neutral-400 leading-relaxed flex-1 mb-4">{project.description}</p>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span key={tag} className="px-2 py-0.5 rounded text-xs font-medium bg-white/5 text-neutral-400 border border-white/8">
            {tag}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3 mt-auto">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-400 hover:text-neutral-100 transition-colors">
            <GithubIcon size={14} /> Code
          </a>
        )}
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors">
            <ExternalLink size={14} /> Live
          </a>
        )}
        {!project.github && !project.live && (
          <span className="text-xs text-neutral-600 italic">Private / in progress</span>
        )}
      </div>
    </motion.article>
  );
}

function CategoryHeading({ label, heading, delay = 0 }: { label: string; heading: string; delay?: number }) {
  return (
    <>
      <motion.p variants={fadeUp(delay)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
        className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-2">
        {label}
      </motion.p>
      <motion.h3 variants={fadeUp(delay + 0.06)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
        className="text-xl font-bold text-neutral-100 tracking-tight mb-8">
        {heading}
      </motion.h3>
    </>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });

  return (
    <section id="projects" className="py-20 md:py-32 section-padding" style={{ background: "#0a0a0a" }}>
      <div className="max-content" ref={ref}>
        <motion.p variants={fadeUp(0)} initial="hidden" animate={inView ? "visible" : "hidden"}
          transition={{ ease: LUXURY_EASE }}
          className="text-xs font-semibold uppercase tracking-widest text-primary-500 mb-3">
          Projects
        </motion.p>
        <motion.h2 variants={fadeUp(0.06)} initial="hidden" animate={inView ? "visible" : "hidden"}
          className="text-2xl md:text-[2rem] font-bold text-neutral-100 tracking-tight mb-3">
          Things I&apos;ve built &amp; analysed
        </motion.h2>
        <motion.p variants={fadeUp(0.12)} initial="hidden" animate={inView ? "visible" : "hidden"}
          className="text-neutral-500 max-w-xl mb-14">
          A mix of logistics research and technical automation — reflecting both sides of my background.
        </motion.p>

        <div className="mb-16">
          <CategoryHeading label="Logistics & Supply Chain" heading="Market research & data analysis" />
          <div className="grid sm:grid-cols-2 gap-6">
            {logisticsProjects.map((p, i) => (
              <ScrollDrivenCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>

        <div>
          <CategoryHeading label="Technical" heading="Automation & tooling" delay={0.04} />
          <div className="grid sm:grid-cols-2 gap-6">
            {technicalProjects.map((p, i) => (
              <ScrollDrivenCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
