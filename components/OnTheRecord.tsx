"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";

const caseLabel =
  "font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-text-secondary";
const serif = "font-[family-name:var(--font-display)]";

type Entry = { subject: string; quote: string };

const entries: Entry[] = [
  {
    subject: "On building",
    quote:
      "Every line of software is an opinion about how the business should work. When you outsource the software, you outsource the opinion.",
  },
  {
    subject: "On buying software",
    quote:
      "A vendor who doesn't understand your work isn't a partner. They're rent. And the lease always goes up.",
  },
  {
    subject: "On AI",
    quote:
      "AI didn't make me a developer. It let twenty years of domain knowledge finally build itself into something usable.",
  },
  {
    subject: "On the job",
    quote:
      "A newsroom's survival is decided by the work that never gets a byline — ad ops, pricing, compliance, forecasting. That's the whole job.",
  },
  {
    subject: "On local news",
    quote:
      "The cliff is close. When a local newsroom goes dark, the stories only a local reporter would have found go dark with it. I run a $40 million agency and build the software underneath it. Both exist for one reason — keep the newsroom open.",
  },
];

export default function OnTheRecord() {
  return (
    <SectionWrapper
      id="on-the-record"
      className="py-24 md:py-32 bg-bg-elevated border-y border-border"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-baseline gap-4 mb-6">
          <span className={`${caseLabel} text-accent`}>Case № VI</span>
          <span className={caseLabel}>On the record</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`${serif} text-text leading-[1.02] tracking-[-0.02em] mb-4`}
          style={{
            fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)",
            fontWeight: 420,
          }}
        >
          Five things{" "}
          <span className="italic text-accent">worth saying once.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="font-[family-name:var(--font-body)] text-text-secondary italic mb-16 max-w-3xl"
          style={{ fontSize: "1.2rem", lineHeight: 1.45 }}
        >
          Quotable notes from the margins of the work.
        </motion.p>

        <motion.div 
          className="border-t border-text"
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {entries.map((entry, i) => (
            <motion.blockquote
              key={entry.subject}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="grid grid-cols-12 gap-6 md:gap-10 py-10 md:py-12 border-b border-border group cursor-default hover:bg-bg/30 transition-colors -mx-4 px-4 relative"
            >
              {/* Decorative quote mark */}
              <motion.span
                className="absolute left-0 top-8 text-accent/10 font-[family-name:var(--font-display)] text-6xl hidden md:block"
                style={{ fontWeight: 400 }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2 }}
              >
                &ldquo;
              </motion.span>
              
              <div className="col-span-12 md:col-span-3">
                <p className={`${caseLabel} text-accent italic group-hover:translate-x-1 transition-transform`}>
                  {entry.subject}
                </p>
              </div>
              <div className="col-span-12 md:col-span-9">
                <p
                  className={`${serif} text-text leading-[1.15] tracking-[-0.01em] group-hover:text-accent transition-colors`}
                  style={{
                    fontSize: "clamp(1.4rem, 2.4vw, 2rem)",
                    fontWeight: 440,
                  }}
                >
                  &ldquo;{entry.quote}&rdquo;
                </p>
              </div>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
