"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";

const caseLabel =
  "font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-text-secondary";
const serif = "font-[family-name:var(--font-display)]";
const body = "font-[family-name:var(--font-body)]";

export default function CostRevolution() {
  return (
    <SectionWrapper id="cost" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Case number + label */}
        <div className="flex items-baseline gap-4 mb-6">
          <span className={`${caseLabel} text-accent`}>Case № I</span>
          <span className={caseLabel}>The capability gap</span>
        </div>

        {/* Editorial headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`${serif} text-text leading-[1.02] tracking-[-0.02em] mb-8`}
          style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            fontWeight: 420,
          }}
        >
          The old platform cost twenty-two thousand three hundred dollars a
          month, and couldn&apos;t do any of the interesting things.
        </motion.h2>

        {/* Two-column editorial body */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`${body} text-text-secondary space-y-5 max-w-2xl`}
            style={{ fontSize: "1.1rem", lineHeight: 1.55 }}
          >
            <p>
              What the vendor charged for was a reporting surface. What the
              business actually needed was everything underneath it: agentic
              prospect research, contract-aware pricing, real-time inventory
              across digital, print, and email, compliance workflows, document
              intelligence, forecast-grade sales data, and a CRM bridge that
              understood the work. None of it came in the contract. None of it
              was on the roadmap. None of it existed in the market then.{" "}
              <span className="text-text italic">
                None of it exists in the market now, either.
              </span>
            </p>
            <p>
              So it got built. On the same stack every modern company already
              pays for — Postgres, React, TypeScript, a handful of AI providers
              — in the hands of the person who lived inside the problem. The
              cost difference is real, but it isn&apos;t the point. The point
              is that no vendor contract at any price was going to close this
              gap. It took someone who carried a number for twenty years and
              decided to stop waiting.
            </p>
          </motion.div>

          {/* Right-side pull-quote */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:w-64 md:pl-10 md:border-l md:border-border"
          >
            <div className="mb-6">
              <p className={`${caseLabel} mb-2`}>What they charged</p>
              <p
                className={`${serif} text-text-muted line-through decoration-accent/60`}
                style={{
                  fontSize: "2rem",
                  fontWeight: 420,
                  lineHeight: 1,
                }}
              >
                $22,300
              </p>
              <p className={`${caseLabel} mt-1 lowercase`}>per month</p>
            </div>
            <div>
              <p className={`${caseLabel} mb-2 text-accent`}>What it costs now</p>
              <p
                className={`${serif} text-text`}
                style={{
                  fontSize: "2.75rem",
                  fontWeight: 420,
                  lineHeight: 1,
                }}
              >
                $500
              </p>
              <p className={`${caseLabel} mt-1 lowercase`}>per month</p>
            </div>
            <div className="mt-6 pt-5 border-t border-border">
              <p
                className={`${serif} text-accent italic leading-snug`}
                style={{ fontSize: "1rem", fontWeight: 420 }}
              >
                The cost is the footnote. The capability is the case.
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </SectionWrapper>
  );
}
