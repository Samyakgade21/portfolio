"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight, Phone, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import MagneticIcon from "@/components/MagneticIcon";
import { fadeUp, VIEWPORT } from "@/lib/motion";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 section-padding" style={{ background: "#0f0f0f" }}>
      <div className="max-content">
        <div className="max-w-2xl mx-auto text-center">
          <motion.p variants={fadeUp(0)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
            className="text-xs font-semibold uppercase tracking-widest text-primary-500 mb-3">
            Contact
          </motion.p>
          <motion.h2 variants={fadeUp(0.07)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
            className="text-2xl md:text-[2rem] font-bold text-neutral-100 tracking-tight mb-4">
            Let&apos;s connect
          </motion.h2>
          <motion.p variants={fadeUp(0.13)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
            className="text-neutral-400 leading-relaxed mb-10">
            I&apos;m actively looking for internship and working-student opportunities in supply
            chain, procurement, or logistics analytics in the DACH region. Open to full-time roles
            from 2026. My inbox is always open.
          </motion.p>

          <motion.div variants={fadeUp(0.18)} initial="hidden" whileInView="visible" viewport={VIEWPORT} className="mb-10">
            <a
              href="mailto:samgade01@gmail.com"
              className="inline-flex items-center gap-2 h-12 px-6 rounded text-sm font-medium bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 transition-colors duration-150"
            >
              <Mail size={15} />
              samgade01@gmail.com
              <ArrowRight size={14} />
            </a>
          </motion.div>

          <motion.div variants={fadeUp(0.22)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 text-sm text-neutral-500">
            <span className="inline-flex items-center gap-1.5"><Phone size={13} />+49 163 7238338</span>
            <span className="hidden sm:block text-neutral-700">·</span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={13} />Hamburg, Germany</span>
          </motion.div>

          <motion.div variants={fadeUp(0.26)} initial="hidden" whileInView="visible" viewport={VIEWPORT}
            className="flex items-center justify-center gap-8">
            {[
              { icon: GithubIcon,   href: "https://github.com/samyakgade",      label: "GitHub" },
              { icon: LinkedinIcon, href: "https://linkedin.com/in/samyakgade", label: "LinkedIn" },
            ].map(({ icon: Icon, href, label }) => (
              <MagneticIcon key={label} href={href} label={label} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-100 transition-colors cursor-pointer">
                <Icon size={16} />{label}
              </MagneticIcon>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
