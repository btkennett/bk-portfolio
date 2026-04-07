"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";

const principles = [
  {
    label: "Not \u201Cno-code.\u201D",
    detail:
      "Full TypeScript, React, Node.js, PostgreSQL. Production-grade architecture with real engineering patterns.",
  },
  {
    label: "AI as collaborator.",
    detail:
      "Claude Opus, GPT-5, and Gemini aren\u2019t writing code for me. They\u2019re thinking partners that amplify domain expertise into working systems.",
  },
  {
    label: "Domain expert > dev team.",
    detail:
      "Twenty years of media sales knowledge means I build what actually solves the problem \u2014 not what an engineer guesses the problem might be.",
  },
  {
    label: "Ship in hours, not quarters.",
    detail:
      "New capabilities go from idea to production in a single session. No sprint planning. No ticket backlogs. No waiting.",
  },
];

export default function AIAdvantage() {
  return (
    <SectionWrapper id="ai" className="py-32 md:py-40">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
          <span className="text-accent text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-mono)]">
            The Method
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold text-center mb-6"
        >
          The future isn&apos;t learning to code.
          <br />
          <span className="text-accent">
            It&apos;s knowing what to build.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-text-secondary text-center text-lg mb-16 max-w-2xl mx-auto"
        >
          AI didn&apos;t replace the need for expertise. It unlocked the people who have it.
        </motion.p>

        <div className="space-y-6">
          {principles.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 md:p-8 flex flex-col md:flex-row md:items-start gap-4"
            >
              <span className="text-accent font-[family-name:var(--font-display)] font-bold text-lg md:text-xl shrink-0 md:w-56">
                {p.label}
              </span>
              <p className="text-text-secondary leading-relaxed">{p.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
