"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";
import { systems } from "@/lib/data";

const caseLabel =
  "font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-text-secondary";
const serif = "font-[family-name:var(--font-display)]";
const body = "font-[family-name:var(--font-body)]";

export default function SystemConstellation() {
  return (
    <SectionWrapper
      id="systems"
      className="py-24 md:py-32 bg-bg-elevated border-y border-border"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-baseline gap-4 mb-6">
          <span className={`${caseLabel} text-accent`}>Case № IV</span>
          <span className={caseLabel}>The ecosystem</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`${serif} text-text leading-[1.05] tracking-[-0.02em] mb-4`}
          style={{
            fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)",
            fontWeight: 420,
          }}
        >
          Not a project.{" "}
          <span className="italic text-accent">A platform.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className={`${body} text-text-secondary italic mb-16 max-w-3xl`}
          style={{ fontSize: "1.2rem", lineHeight: 1.45 }}
        >
          What started as one replacement became a connected operating
          ecosystem. Planning, forecasting, compliance, document intelligence,
          and orchestration all share infrastructure, data contracts, and AI
          capabilities across a family of applications.
        </motion.p>

        {/* Editorial ecosystem grid — practice areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 border-t border-text pt-12">
          {systems.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative"
            >
              <p className={`${caseLabel} text-accent mb-2 italic`}>
                {s.label}
              </p>
              <h3
                className={`${serif} text-text leading-tight mb-4`}
                style={{
                  fontSize: "clamp(1.45rem, 2.2vw, 2.1rem)",
                  fontWeight: 520,
                }}
              >
                {s.name}
              </h3>
              <p
                className={`${body} text-text-secondary mb-5`}
                style={{ fontSize: "1rem", lineHeight: 1.55 }}
              >
                {s.description}
              </p>
              <ul
                className={`${body} text-text-secondary space-y-1 mb-5`}
                style={{ fontSize: "0.92rem", lineHeight: 1.5 }}
              >
                {s.features.map((f) => (
                  <li key={f} className="flex items-baseline gap-2">
                    <span className="text-accent/70 font-[family-name:var(--font-mono)] text-[10px] shrink-0">
                      ·
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-x-3 gap-y-1 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.15em] uppercase text-text-muted">
                {s.tech.map((t, j) => (
                  <span key={t}>
                    {t}
                    {j < s.tech.length - 1 && (
                      <span className="ml-3 text-text-muted/50">·</span>
                    )}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
