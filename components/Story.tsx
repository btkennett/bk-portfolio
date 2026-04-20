"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";

const paragraphs = [
  {
    text: "grew a local digital advertising business to $40 million in annual revenue with industry-leading margins and a 92% client retention rate. While running that operation, I watched enterprise tools burn through our budget \u2014 $22,000 a month for platforms that delivered generic reports nobody acted on.",
    highlight: false,
    dropCap: "I",
  },
  {
    text: "No CS degree. No engineering team. No venture funding. Just twenty years of domain expertise and a conviction that the people who understand the problem should be the ones building the solution.",
    highlight: false,
  },
  {
    text: "So I built it. All of it \u2014 while still running the business. An entire operating ecosystem \u2014 media planning, order management, competitive intelligence, sales forecasting, document processing, inventory management \u2014 powered by agentic AI that actually understands what our clients need.",
    highlight: true,
  },
  {
    text: "Not automation. Intelligence. Systems that research prospects, analyze competitors, score deals, and generate strategic recommendations tied to real client needs. This isn\u2019t where the industry was headed \u2014 it\u2019s where it needed to be decades ago.",
    highlight: false,
  },
  {
    text: "Why? Because local journalism is dying \u2014 and nobody else is going to save it. Every dollar of efficiency I create funds another reporter, another investigation, another story that holds power accountable. If the business side can\u2019t sustain the mission, the mission disappears. So why not me.",
    highlight: true,
  },
];

export default function Story() {
  return (
    <SectionWrapper id="story" className="py-24 md:py-32 relative">
      {/* Decorative side accent */}
      <motion.div 
        className="absolute left-0 top-32 w-1 h-32 bg-accent/20 hidden lg:block"
        initial={{ scaleY: 0, originY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      />
      
      <div className="max-w-3xl mx-auto px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-baseline gap-4 mb-12"
        >
          <motion.span 
            className="font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-accent"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Leader
          </motion.span>
          <motion.span 
            className="font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-text-secondary"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            The mission
          </motion.span>
        </motion.div>

        <div className="space-y-8 font-[family-name:var(--font-body)]">
          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className={`text-lg md:text-xl leading-relaxed relative ${
                p.highlight
                  ? "text-text border-l-2 border-accent pl-6 hover:border-l-4 transition-all"
                  : "text-text-secondary hover:text-text transition-colors"
              }`}
            >
              {p.dropCap && (
                <motion.span
                  className="font-[family-name:var(--font-display)] text-text float-left mr-2 mt-[0.08em]"
                  style={{
                    fontSize: "4.25em",
                    lineHeight: "0.82",
                    fontWeight: 500,
                    letterSpacing: "-0.02em",
                  }}
                  aria-hidden
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  {p.dropCap}
                </motion.span>
              )}
              {p.text}
            </motion.p>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
