"use client";

import { motion } from "framer-motion";

const caseLabel =
  "font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-text-secondary";
const serif = "font-[family-name:var(--font-display)]";
const body = "font-[family-name:var(--font-body)]";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-text">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline gap-4 mb-6">
          <span className={`${caseLabel} text-accent`}>Colophon</span>
          <span className={caseLabel}>— fin.</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`${serif} text-text leading-[1.02] tracking-[-0.02em] mb-10`}
          style={{
            fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
            fontWeight: 420,
          }}
        >
          This is the work.
          <br />
          <span className="italic text-accent">
            The rest is just an address.
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className={`${body} text-text-secondary max-w-3xl space-y-5`}
          style={{ fontSize: "1.05rem", lineHeight: 1.6 }}
        >
          <p>
            Set in{" "}
            <span className="italic text-text">Fraunces</span> and{" "}
            <span className="italic text-text">Newsreader</span>, with{" "}
            <span className="italic text-text">Instrument Sans</span> for the
            chrome. Written and built by Brian Kennett. Published from
            Minneapolis, Minnesota — a city with a newsroom worth saving.
          </p>
          <p>
            The software in these pages runs in production for a local media
            business. The systems, the numbers, and the ticker are drawn from
            that work. Correspondence, counsel, and the occasional good
            question find me at{" "}
            <a
              href="https://www.linkedin.com/in/briankennett/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text underline decoration-accent/60 decoration-[1.5px] underline-offset-[5px] hover:text-accent transition-colors"
            >
              LinkedIn
            </a>{" "}
            or{" "}
            <a
              href="mailto:btkennett@gmail.com"
              className="text-text underline decoration-accent/60 decoration-[1.5px] underline-offset-[5px] hover:text-accent transition-colors"
            >
              btkennett@gmail.com
            </a>
            .
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row md:items-baseline md:justify-between gap-3"
        >
          <p className={caseLabel}>
            &copy; {year} · Brian Kennett · All rights reserved
          </p>
          <p className={`${caseLabel} italic`}>
            Built with the same stack the rest of it runs on.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
