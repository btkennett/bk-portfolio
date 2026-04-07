"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden gradient-mesh noise-overlay grid-bg">
      {/* Radial glow behind name */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        {/* Pre-title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-text-secondary text-sm md:text-base tracking-[0.3em] uppercase mb-6 font-[family-name:var(--font-mono)]"
        >
          VP, Digital Advertising &middot; AI-First Builder
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-8 text-glow"
        >
          <span className="text-text">BRIAN</span>
          <br />
          <span className="text-accent">KENNETT</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg md:text-xl lg:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed mb-4"
        >
          I replaced a{" "}
          <span className="text-accent font-semibold">$22,000/month</span>{" "}
          platform with one I built for{" "}
          <span className="text-accent font-semibold">$500</span>.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto"
        >
          Then I made it smarter than anything on the market.
        </motion.p>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-wrap justify-center gap-3 mt-10"
        >
          {["$40M Revenue Builder", "92% Client Retention", "AI-First Builder", "8+ Production Systems"].map(
            (tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 rounded-full border border-border text-xs md:text-sm text-text-secondary font-[family-name:var(--font-mono)] tracking-wide"
              >
                {tag}
              </span>
            )
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-indicator z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-text-muted text-xs tracking-[0.2em] uppercase font-[family-name:var(--font-mono)]">
            Scroll
          </span>
          <svg
            width="20"
            height="28"
            viewBox="0 0 20 28"
            fill="none"
            className="text-text-muted"
          >
            <rect
              x="1"
              y="1"
              width="18"
              height="26"
              rx="9"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="10"
              cy="9"
              r="2.5"
              fill="currentColor"
              animate={{ cy: [9, 17, 9] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
