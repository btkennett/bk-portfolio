"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";
import { spotlights } from "@/lib/data";

const caseLabel =
  "font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-text-secondary";
const serif = "font-[family-name:var(--font-display)]";
const body = "font-[family-name:var(--font-body)]";

const toRoman = (n: number): string => {
  const romans = [
    "I",
    "II",
    "III",
    "IV",
    "V",
    "VI",
    "VII",
    "VIII",
    "IX",
    "X",
    "XI",
    "XII",
  ];
  return romans[n] ?? String(n + 1);
};

export default function FeatureSpotlights() {
  return (
    <SectionWrapper id="features" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-baseline gap-4 mb-6">
          <span className={`${caseLabel} text-accent`}>Case № III</span>
          <span className={caseLabel}>The capabilities</span>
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
          Enterprise-grade.{" "}
          <span className="italic text-accent">Solo-built.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className={`${body} text-text-secondary italic mb-16 max-w-3xl`}
          style={{ fontSize: "1.2rem", lineHeight: 1.45 }}
        >
          A short catalog of what has shipped and what it does.
        </motion.p>

        <motion.div 
          className="border-t border-text"
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {spotlights.map((spotlight, i) => (
            <motion.article
              key={spotlight.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="grid grid-cols-12 gap-6 md:gap-10 py-8 md:py-10 border-b border-border group cursor-default hover:bg-bg-elevated/50 transition-colors -mx-4 px-4"
            >
              <div className="col-span-12 md:col-span-1">
                <motion.span
                  className={`${serif} text-accent inline-block`}
                  style={{
                    fontSize: "1.75rem",
                    fontWeight: 420,
                    fontStyle: "italic",
                  }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {toRoman(i)}.
                </motion.span>
              </div>
              <div className="col-span-12 md:col-span-4">
                <h3
                  className={`${serif} text-text leading-tight group-hover:text-accent transition-colors`}
                  style={{
                    fontSize: "clamp(1.35rem, 2vw, 1.9rem)",
                    fontWeight: 520,
                  }}
                >
                  {spotlight.title}
                </h3>
              </div>
              <div className="col-span-12 md:col-span-7">
                <p
                  className={`${body} text-text-secondary group-hover:text-text transition-colors`}
                  style={{ fontSize: "1.05rem", lineHeight: 1.55 }}
                >
                  {spotlight.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
