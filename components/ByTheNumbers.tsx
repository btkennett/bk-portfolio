"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";
import AnimatedCounter from "./ui/AnimatedCounter";
import { stats } from "@/lib/data";

export default function ByTheNumbers() {
  return (
    <SectionWrapper id="numbers" className="py-32 md:py-40">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
          <span className="text-accent text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-mono)]">
            By The Numbers
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-display)] text-accent text-glow mb-3">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <div className="text-text-secondary text-sm font-[family-name:var(--font-mono)] tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* The punchline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-4 glass-card px-10 py-6 glow-orange">
            <span className="text-6xl md:text-7xl font-bold font-[family-name:var(--font-display)] text-accent text-glow">
              1
            </span>
            <div className="text-left">
              <span className="text-xl md:text-2xl font-[family-name:var(--font-display)] font-semibold text-text">
                Builder
              </span>
              <br />
              <span className="text-text-muted text-sm font-[family-name:var(--font-mono)]">
                with AI
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
