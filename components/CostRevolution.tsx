"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "./ui/SectionWrapper";
import AnimatedCounter from "./ui/AnimatedCounter";

function ProgressRing({ inView }: { inView: boolean }) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const target = circumference * 0.01; // 99% filled = 1% remaining

  return (
    <svg width="160" height="160" viewBox="0 0 160 160" className="transform -rotate-90">
      {/* Background ring */}
      <circle
        cx="80"
        cy="80"
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth="8"
      />
      {/* Progress ring */}
      <motion.circle
        cx="80"
        cy="80"
        r={radius}
        fill="none"
        stroke="#FF9900"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={inView ? { strokeDashoffset: target } : {}}
        transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
        style={{ filter: "drop-shadow(0 0 8px rgba(255,153,0,0.5))" }}
      />
    </svg>
  );
}

export default function CostRevolution() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="cost" className="py-32 md:py-40">
      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
          <span className="text-accent text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-mono)]">
            The Numbers
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
        </motion.div>

        {/* Main cost comparison */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex flex-col md:flex-row items-center gap-6 md:gap-10 mb-8"
          >
            {/* Old cost */}
            <div className="flex flex-col items-center">
              <span className="text-text-muted text-sm font-[family-name:var(--font-mono)] mb-2">
                BEFORE
              </span>
              <span className="text-4xl md:text-6xl font-[family-name:var(--font-display)] font-bold text-text-secondary line-through decoration-accent/50 decoration-2">
                $22,300
              </span>
              <span className="text-text-muted text-sm mt-1">/month</span>
            </div>

            {/* Arrow */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-accent text-3xl md:text-4xl"
            >
              &rarr;
            </motion.div>

            {/* New cost */}
            <div className="flex flex-col items-center">
              <span className="text-accent text-sm font-[family-name:var(--font-mono)] mb-2">
                AFTER
              </span>
              <span className="text-5xl md:text-7xl font-[family-name:var(--font-display)] font-bold text-accent text-glow">
                $334
              </span>
              <span className="text-text-muted text-sm mt-1">/month</span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-text-muted text-sm font-[family-name:var(--font-mono)]"
          >
            Replaced TapClicks Orders + Workflow
          </motion.p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Progress ring */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8 flex flex-col items-center justify-center"
          >
            <div className="relative">
              <ProgressRing inView={isInView} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold font-[family-name:var(--font-display)] text-accent">
                  {isInView ? "99%" : "0%"}
                </span>
              </div>
            </div>
            <span className="text-text-secondary text-sm mt-4">Cost Reduction</span>
          </motion.div>

          {/* Annual savings */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="glass-card p-8 flex flex-col items-center justify-center"
          >
            <span className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-display)] text-accent text-glow">
              <AnimatedCounter value={264} prefix="$" suffix="K+" />
            </span>
            <span className="text-text-secondary text-sm mt-4">Saved Annually</span>
          </motion.div>

          {/* Events tracked */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="glass-card p-8 flex flex-col items-center justify-center"
          >
            <span className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-display)] text-text">
              <AnimatedCounter value={2864} suffix="+" />
            </span>
            <span className="text-text-secondary text-sm mt-4">Events Tracked (30d)</span>
          </motion.div>
        </div>

        {/* Service provider strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {[
            "Anthropic",
            "OpenAI",
            "Google Cloud",
            "DataForSEO",
            "Apify",
            "Exa",
            "ElevenLabs",
            "Brandfetch",
            "Cloudflare R2",
            "HubSpot",
            "Sailthru",
            "Naviga",
          ].map((provider) => (
            <span
              key={provider}
              className="px-3 py-1 rounded-full border border-border text-xs text-text-muted font-[family-name:var(--font-mono)]"
            >
              {provider}
            </span>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
