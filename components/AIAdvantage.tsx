"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";

const principles: { label: string; detail: string }[] = [
  {
    label: "Not no-code.",
    detail:
      "Full TypeScript, React, Node, Postgres. Production-grade architecture with real engineering patterns — nothing abstracted behind a drag-and-drop builder.",
  },
  {
    label: "AI as collaborator.",
    detail:
      "Claude Opus, GPT-5, and Gemini are not writing code on their own. They are thinking partners that amplify domain expertise into working systems.",
  },
  {
    label: "Domain expert > dev team.",
    detail:
      "Twenty years of media sales knowledge means I build what actually solves the problem — not what an engineer guesses the problem might be.",
  },
  {
    label: "Ship in hours, not quarters.",
    detail:
      "New capabilities go from idea to production in a single session. No sprint planning. No ticket backlogs. No waiting.",
  },
];

const caseLabel =
  "font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-text-secondary";
const serif = "font-[family-name:var(--font-display)]";
const body = "font-[family-name:var(--font-body)]";

export default function AIAdvantage() {
  return (
    <SectionWrapper id="method" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-baseline gap-4 mb-6">
          <span className={`${caseLabel} text-accent`}>Case № V</span>
          <span className={caseLabel}>The method</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`${serif} text-text leading-[1.02] tracking-[-0.02em] mb-6`}
          style={{
            fontSize: "clamp(2.25rem, 5.5vw, 4.75rem)",
            fontWeight: 420,
          }}
        >
          The future isn&apos;t learning to code.
          <br />
          <span className="italic text-accent">
            It&apos;s knowing what to build.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className={`${body} text-text-secondary italic mb-16 max-w-3xl`}
          style={{ fontSize: "1.2rem", lineHeight: 1.45 }}
        >
          AI did not replace the need for expertise. It unlocked the people
          who have it.
        </motion.p>

        <motion.div 
          className="border-t border-text"
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {principles.map((p, i) => (
            <motion.article
              key={p.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="grid grid-cols-12 gap-6 md:gap-10 py-8 md:py-10 border-b border-border group cursor-default hover:bg-bg-elevated/30 transition-colors -mx-4 px-4"
            >
              <div className="col-span-12 md:col-span-4 relative">
                {/* Animated accent line on hover */}
                <motion.div 
                  className="absolute -left-4 top-0 bottom-0 w-0.5 bg-accent origin-top"
                  initial={{ scaleY: 0 }}
                  whileHover={{ scaleY: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <p
                  className={`${serif} text-accent leading-tight group-hover:translate-x-2 transition-transform`}
                  style={{
                    fontSize: "clamp(1.35rem, 2vw, 1.9rem)",
                    fontWeight: 520,
                    fontStyle: "italic",
                  }}
                >
                  {p.label}
                </p>
              </div>
              <div className="col-span-12 md:col-span-8">
                <p
                  className={`${body} text-text-secondary group-hover:text-text transition-colors`}
                  style={{ fontSize: "1.1rem", lineHeight: 1.55 }}
                >
                  {p.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
