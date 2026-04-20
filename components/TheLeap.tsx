"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";

const beforeItems = [
  "Static reports nobody reads.",
  "Generic recommendations for every client.",
  "Tools built by engineers who never carried a number.",
  "Months of dev cycles for routine changes.",
  "$22K a month for dashboards that collect dust.",
];

const afterItems = [
  "Agentic research that treats each prospect as its own problem.",
  "Strategic recommendations tied to actual client needs.",
  "Built by the operator who lives inside the problem.",
  "New capabilities shipped in hours, not quarters.",
  "An entire operating system for less than the price of one dashboard seat.",
];

const caseLabel =
  "font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-text-secondary";
const serif = "font-[family-name:var(--font-display)]";
const body = "font-[family-name:var(--font-body)]";

export default function TheLeap() {
  return (
    <SectionWrapper id="leap" className="py-24 md:py-32 bg-bg-elevated border-y border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-baseline gap-4 mb-6">
          <span className={`${caseLabel} text-accent`}>Case № II</span>
          <span className={caseLabel}>Reframe</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`${serif} text-text leading-[1.05] tracking-[-0.02em] mb-6`}
          style={{
            fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)",
            fontWeight: 420,
          }}
        >
          This isn&apos;t automation.
          <br />
          <span className="italic text-accent">This is intelligence.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className={`${body} text-text-secondary italic mb-14 max-w-3xl`}
          style={{ fontSize: "1.2rem", lineHeight: 1.45 }}
        >
          The media industry has been stuck with tools designed for a different
          era. So I built what should have existed all along.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <h3 className={`${caseLabel} pb-3 border-b border-text-muted/40`}>
              The industry standard
            </h3>
            <ul className={`${body} mt-5 space-y-4 text-text-muted`} style={{ fontSize: "1.02rem", lineHeight: 1.5 }}>
              {beforeItems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                  className="flex items-baseline gap-3 group cursor-default"
                >
                  <motion.span 
                    className="text-text-muted/60 font-[family-name:var(--font-mono)] text-xs shrink-0 group-hover:text-accent transition-colors"
                    whileHover={{ rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    ×
                  </motion.span>
                  <span className="group-hover:text-text-secondary transition-colors">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            {/* Decorative accent dot */}
            <motion.div 
              className="absolute -left-8 top-0 w-2 h-2 bg-accent rounded-full hidden md:block"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: "spring" }}
            />
            
            <h3 className={`${caseLabel} text-accent pb-3 border-b border-accent/50`}>
              What I built
            </h3>
            <ul className={`${body} mt-5 space-y-4 text-text`} style={{ fontSize: "1.02rem", lineHeight: 1.5 }}>
              {afterItems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i + 0.2, duration: 0.4 }}
                  className="flex items-baseline gap-3 group cursor-default"
                >
                  <motion.span 
                    className="text-accent font-[family-name:var(--font-mono)] text-xs shrink-0"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i + 0.3, type: "spring", stiffness: 400 }}
                  >
                    ✓
                  </motion.span>
                  <span className="group-hover:translate-x-1 transition-transform">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
