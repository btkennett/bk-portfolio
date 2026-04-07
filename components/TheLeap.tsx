"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";

const beforeItems = [
  "Static reports nobody reads",
  "Generic recommendations for every client",
  "Tools built by engineers who don\u2019t understand media sales",
  "Months of dev cycles for simple changes",
  "$22K/month for dashboards that collect dust",
];

const afterItems = [
  "Agentic AI that researches each prospect individually",
  "Strategic recommendations tied to actual client needs",
  "Built by the person who lives the problem every day",
  "New capabilities shipped in hours, not quarters",
  "An entire operating system for less than $500/month",
];

export default function TheLeap() {
  return (
    <SectionWrapper id="leap" className="py-32 md:py-40">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
          <span className="text-accent text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-mono)]">
            The Leap
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold text-center mb-4"
        >
          This isn&apos;t automation.
          <br />
          <span className="text-accent">This is intelligence.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-text-secondary text-center text-lg mb-20 max-w-2xl mx-auto"
        >
          The media industry has been stuck with tools designed for a different era. I skipped the queue and built what should have existed all along.
        </motion.p>

        {/* Before / After grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-text-muted/30 to-transparent" />
            <h3 className="text-text-muted text-sm tracking-[0.2em] uppercase font-[family-name:var(--font-mono)] mb-8">
              The Industry Standard
            </h3>
            <ul className="space-y-5">
              {beforeItems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-start gap-3 text-text-secondary"
                >
                  <span className="text-text-muted mt-1 shrink-0">&times;</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 md:p-10 relative overflow-hidden glow-orange"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-transparent" />
            <h3 className="text-accent text-sm tracking-[0.2em] uppercase font-[family-name:var(--font-mono)] mb-8">
              What I Built
            </h3>
            <ul className="space-y-5">
              {afterItems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i + 0.3 }}
                  className="flex items-start gap-3 text-text"
                >
                  <span className="text-accent mt-0.5 shrink-0">&#x2713;</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
