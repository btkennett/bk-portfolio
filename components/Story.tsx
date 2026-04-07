"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";

const paragraphs = [
  {
    text: "I grew a local digital advertising business to $40 million in annual revenue with industry-leading margins and a 92% client retention rate. While running that operation, I watched enterprise tools burn through our budget \u2014 $22,000 a month for platforms that delivered generic reports nobody acted on.",
    highlight: false,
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
    <SectionWrapper id="story" className="py-32 md:py-40">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
          <span className="text-accent text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-mono)]">
            The Story
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
        </motion.div>

        <div className="space-y-8">
          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`text-lg md:text-xl leading-relaxed ${
                p.highlight
                  ? "text-text border-l-2 border-accent pl-6"
                  : "text-text-secondary"
              }`}
            >
              {p.text}
            </motion.p>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
