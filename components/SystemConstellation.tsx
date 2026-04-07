"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SectionWrapper from "./ui/SectionWrapper";
import { systems } from "@/lib/data";

// Positions for constellation nodes (percentage-based for responsiveness)
const nodePositions = [
  { x: 50, y: 18 },  // Compass - top center
  { x: 82, y: 28 },  // Compass V2 - top right
  { x: 90, y: 55 },  // Flux - right
  { x: 78, y: 78 },  // Forge - bottom right
  { x: 50, y: 88 },  // Worker - bottom center
  { x: 22, y: 78 },  // st-docs - bottom left
  { x: 10, y: 55 },  // mn-shield - left
  { x: 18, y: 28 },  // fn-docs - top left
];

const hubPosition = { x: 50, y: 52 };

export default function SystemConstellation() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedSystem = systems.find((s) => s.id === selected);

  return (
    <SectionWrapper id="systems" className="py-32 md:py-40">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
          <span className="text-accent text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-mono)]">
            The Ecosystem
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold text-center mb-4"
        >
          8 systems.{" "}
          <span className="text-accent">One builder.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-text-secondary text-center text-lg mb-16 max-w-xl mx-auto"
        >
          A complete operating ecosystem, interconnected and production-grade.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Constellation SVG - desktop */}
          <div className="lg:col-span-3 relative hidden md:block">
            <div className="aspect-square max-w-[600px] mx-auto relative">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full absolute inset-0"
              >
                {/* Connection lines from hub to nodes */}
                {nodePositions.map((pos, i) => (
                  <motion.line
                    key={`line-${i}`}
                    x1={hubPosition.x}
                    y1={hubPosition.y}
                    x2={pos.x}
                    y2={pos.y}
                    stroke={selected === systems[i].id ? "#FF9900" : "rgba(255,255,255,0.06)"}
                    strokeWidth={selected === systems[i].id ? "0.4" : "0.2"}
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.1 * i }}
                  />
                ))}
              </svg>

              {/* Hub node */}
              <motion.button
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, type: "spring" }}
                className="absolute w-16 h-16 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center cursor-default"
                style={{
                  left: `${hubPosition.x}%`,
                  top: `${hubPosition.y}%`,
                  transform: "translate(-50%, -50%)",
                  boxShadow: "0 0 30px rgba(255,153,0,0.3)",
                }}
              >
                <span className="text-accent font-bold text-xs font-[family-name:var(--font-mono)]">
                  BK
                </span>
              </motion.button>

              {/* System nodes */}
              {systems.map((system, i) => (
                <motion.button
                  key={system.id}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 * i + 0.3 }}
                  whileHover={{ scale: 1.15 }}
                  onClick={() =>
                    setSelected(selected === system.id ? null : system.id)
                  }
                  className={`absolute flex flex-col items-center gap-1.5 cursor-pointer group`}
                  style={{
                    left: `${nodePositions[i].x}%`,
                    top: `${nodePositions[i].y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      selected === system.id
                        ? "bg-accent/20 border-accent shadow-[0_0_20px_rgba(255,153,0,0.3)]"
                        : "bg-bg-card border-border group-hover:border-accent/40"
                    }`}
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: system.color }}
                    />
                  </div>
                  <span
                    className={`text-[10px] font-[family-name:var(--font-mono)] tracking-wide whitespace-nowrap transition-colors ${
                      selected === system.id
                        ? "text-accent"
                        : "text-text-muted group-hover:text-text-secondary"
                    }`}
                  >
                    {system.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Mobile: simple list */}
          <div className="md:hidden space-y-3">
            {systems.map((system) => (
              <button
                key={system.id}
                onClick={() =>
                  setSelected(selected === system.id ? null : system.id)
                }
                className={`w-full text-left glass-card p-4 flex items-center gap-4 transition-all ${
                  selected === system.id ? "border-accent/30 glow-orange" : ""
                }`}
              >
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: system.color }}
                />
                <div>
                  <span className="text-sm font-semibold">{system.name}</span>
                  <span className="text-xs text-text-muted ml-2">
                    {system.label}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {selectedSystem ? (
                <motion.div
                  key={selectedSystem.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card p-8"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: selectedSystem.color }}
                    />
                    <h3 className="text-xl font-[family-name:var(--font-display)] font-bold">
                      {selectedSystem.name}
                    </h3>
                  </div>
                  <p className="text-accent text-xs font-[family-name:var(--font-mono)] tracking-wide mb-4">
                    {selectedSystem.label}
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-6">
                    {selectedSystem.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {selectedSystem.features.map((f) => (
                      <li
                        key={f}
                        className="text-sm text-text-secondary flex items-start gap-2"
                      >
                        <span className="text-accent mt-0.5 shrink-0">&#x2022;</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {selectedSystem.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-xs rounded border border-border text-text-muted font-[family-name:var(--font-mono)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-card p-8 flex flex-col items-center justify-center min-h-[300px] text-center"
                >
                  <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center mb-4">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-text-muted"
                    >
                      <path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                    </svg>
                  </div>
                  <p className="text-text-muted text-sm">
                    Select a system to explore
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
