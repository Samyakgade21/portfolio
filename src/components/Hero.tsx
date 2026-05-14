"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import MagneticIcon from "@/components/MagneticIcon";
import { LUXURY_EASE } from "@/lib/motion";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  // Scroll-driven parallax within the hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Background elements move slower (appear further away)
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  // Headline "Samyak Gade" moves faster (appears closer — depth illusion)
  const headlineY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  // Supporting content fades as you scroll away
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const socials = [
    {
      icon: GithubIcon,
      href: "https://github.com/samyakgade",
      label: "GitHub",
      isLucide: false,
    },
    {
      icon: LinkedinIcon,
      href: "https://linkedin.com/in/samyakgade",
      label: "LinkedIn",
      isLucide: false,
    },
    {
      icon: Mail,
      href: "mailto:samgade01@gmail.com",
      label: "Email",
      isLucide: true,
    },
  ];

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center section-padding pt-16 overflow-hidden"
    >
      {/* Background grid — parallax layer (furthest back) */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        aria-hidden
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(#09090b 1px, transparent 1px), linear-gradient(90deg, #09090b 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </motion.div>

      {/* Accent glow — mid parallax layer */}
      <motion.div
        style={{ y: glowY }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary-500/6 blur-3xl pointer-events-none"
        aria-hidden
      />

      <div className="max-content w-full text-center relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ease: LUXURY_EASE, duration: LUXURY_EASE[1], delay: 0 }}
          style={{ opacity: contentOpacity }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-200 bg-white text-xs font-medium text-neutral-600 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-success-500 animate-pulse" />
          Open to internship &amp; full-time opportunities
        </motion.div>

        {/* Headline — independent parallax (front layer) */}
        <motion.div style={{ y: headlineY }}>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: LUXURY_EASE, duration: 0.9, delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-[3.75rem] font-bold text-neutral-950 tracking-tight leading-[1.08] mb-6"
          >
            Hi, I&apos;m{" "}
            <span className="text-primary-500">Samyak Gade</span>
            <br />
            <span className="text-neutral-600 font-semibold text-3xl md:text-4xl lg:text-[2.75rem]">
              Supply Chain &amp; Tech Professional
            </span>
          </motion.h1>
        </motion.div>

        {/* Supporting content — fades on scroll */}
        <motion.div style={{ opacity: contentOpacity }}>
          <motion.p
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: LUXURY_EASE, duration: 0.8, delay: 0.16 }}
            className="text-base md:text-lg text-neutral-600 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            M.Sc. International Logistics &amp; SCM student at ISM Hamburg, with a B.Tech in
            Computer Science. I bridge supply chain operations and data automation to deliver
            measurable impact.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: LUXURY_EASE, duration: 0.8, delay: 0.22 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16"
          >
            <a
              href="#projects"
              className="inline-flex items-center h-11 px-6 rounded text-sm font-medium bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 transition-colors duration-150 shadow-card"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center h-11 px-6 rounded text-sm font-medium bg-white text-neutral-800 border border-neutral-200 hover:bg-neutral-100 transition-colors duration-150"
            >
              Get in touch
            </a>
          </motion.div>

          {/* Magnetic social icons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: LUXURY_EASE, duration: 0.8, delay: 0.28 }}
            className="flex items-center justify-center gap-6"
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <MagneticIcon
                key={label}
                href={href}
                label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-11 h-11 flex items-center justify-center rounded border border-neutral-200 bg-white text-neutral-600 hover:text-primary-500 hover:border-primary-200 transition-colors duration-150 cursor-pointer"
              >
                <Icon size={17} />
              </MagneticIcon>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6, ease: LUXURY_EASE }}
        style={{ opacity: contentOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs text-neutral-400 hover:text-neutral-600 transition-colors"
        aria-label="Scroll down"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.a>
    </section>
  );
}
