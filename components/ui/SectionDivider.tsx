"use client";

import { motion } from "framer-motion";

interface SectionDividerProps {
  variant?: "ornament" | "line" | "dots";
}

export default function SectionDivider({ variant = "ornament" }: SectionDividerProps) {
  if (variant === "line") {
    return (
      <motion.div
        className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="h-px bg-border"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </motion.div>
    );
  }

  if (variant === "dots") {
    return (
      <motion.div
        className="flex items-center justify-center gap-3 py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-accent/40"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 400 }}
          />
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      className="flex items-center justify-center gap-6 py-8 max-w-5xl mx-auto px-6 md:px-12 lg:px-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="flex-1 h-px bg-border"
        initial={{ scaleX: 0, originX: 1 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
      <motion.span
        className="text-accent text-sm"
        initial={{ scale: 0, rotate: -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
      >
        ◆
      </motion.span>
      <motion.div
        className="flex-1 h-px bg-border"
        initial={{ scaleX: 0, originX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
    </motion.div>
  );
}
