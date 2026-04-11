"use client";

import { useEffect, useState } from "react";
import {
  capabilities,
  lastShipped,
  operatorMeta,
  running,
  thisWeek,
  ticker,
} from "@/lib/console-data";

function formatClock(d: Date): string {
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  const tz =
    d
      .toLocaleTimeString("en-US", { timeZoneName: "short" })
      .split(" ")
      .pop() ?? "";
  return `${hh}:${mm}:${ss} ${tz}`;
}

function formatAgo(totalMinutes: number): string {
  if (totalMinutes < 1) return "just now";
  if (totalMinutes < 60) return `${totalMinutes}m ago`;
  const hours = Math.floor(totalMinutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

const smallCaps =
  "font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] tracking-[0.22em] uppercase";
const columnHead =
  "font-[family-name:var(--font-mono)] text-[11px] tracking-[0.28em] uppercase text-text pb-2 border-b border-text";
const serif = "font-[family-name:var(--font-display)]";
const body = "font-[family-name:var(--font-body)]";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [clock, setClock] = useState("");
  const [driftMinutes, setDriftMinutes] = useState(0);

  useEffect(() => {
    setMounted(true);
    const start = Date.now();
    const update = () => {
      const now = new Date();
      setClock(formatClock(now));
      setDriftMinutes(Math.floor((now.getTime() - start) / 60_000));
    };
    update();
    const id = window.setInterval(update, 1_000);
    return () => window.clearInterval(id);
  }, []);

  const shipped = lastShipped.map((c) => ({
    ...c,
    ago: formatAgo(c.minutesAgo + driftMinutes),
  }));

  const tickerLoop = [...ticker, ...ticker];

  const weeklyEntries: [string, string][] = [
    ["AI Spend", thisWeek.aiSpend],
    ["LLM Calls", thisWeek.llmCalls],
    ["Deploys", thisWeek.deploys],
    ["Prod Tasks", thisWeek.productionTasks],
  ];

  return (
    <section className="relative min-h-[100svh] bg-bg text-text flex flex-col">
      {/* Masthead strip */}
      <header className="px-6 md:px-12 lg:px-16 pt-8 md:pt-10 pb-4">
        <div
          className={`${smallCaps} text-text-secondary flex items-baseline justify-between gap-6`}
        >
          <div className="flex items-baseline gap-3">
            <span className="text-text">{operatorMeta.name}</span>
            <span className="text-text-muted hidden md:inline">·</span>
            <span className="hidden md:inline">{operatorMeta.title}</span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="hidden sm:inline">Vol. VII</span>
            <span className="text-accent">№ 04.11</span>
            <span className="text-text-muted hidden sm:inline">·</span>
            <span className="hidden sm:inline">{operatorMeta.location}</span>
            <span className="text-text-muted">·</span>
            <span suppressHydrationWarning className="text-text">
              {mounted && clock ? clock : "——:——:—— ———"}
            </span>
          </div>
        </div>
      </header>

      {/* Double rule — broadsheet masthead divider */}
      <div className="px-6 md:px-12 lg:px-16">
        <div className="h-[2px] bg-text" />
        <div className="h-px bg-text mt-1" />
      </div>

      {/* MASTHEAD NAME */}
      <div className="px-6 md:px-12 lg:px-16 pt-10 md:pt-16 pb-6 md:pb-10">
        <div className="h-[2px] md:h-[3px] w-14 md:w-20 bg-accent mb-5 md:mb-7" />
        <h1
          className={`${serif} text-text leading-[0.88] tracking-[-0.035em] wordmark-breathe select-none`}
          style={{
            fontSize: "clamp(3.25rem, 11vw, 15rem)",
            fontWeight: 420,
            fontOpticalSizing: "auto",
          }}
        >
          Brian Kennett
        </h1>
      </div>

      {/* Editorial dek */}
      <div className="px-6 md:px-12 lg:px-16 pb-10 md:pb-14 max-w-4xl">
        <p
          className={`${body} italic text-text-secondary leading-[1.3]`}
          style={{
            fontSize: "clamp(1.15rem, 2vw, 1.85rem)",
          }}
        >
          Twenty years on the commercial side of local media — now building
          the software the business actually needs.
        </p>
      </div>

      {/* Hairline before the column grid */}
      <div className="mx-6 md:mx-12 lg:mx-16 h-px bg-border" />

      {/* FOUR-COLUMN BROADSHEET */}
      <div className="flex-1 px-6 md:px-12 lg:px-16 py-8 md:py-12">
        <div className="grid grid-cols-12 gap-x-6 md:gap-x-8 gap-y-10">
          {/* I. PRACTICE */}
          <section className="col-span-12 md:col-span-6 lg:col-span-3">
            <h2 className={columnHead}>
              <span className="text-accent mr-2">I.</span>Practice
            </h2>
            <ul className={`${body} mt-4 space-y-1.5 text-text text-[15px] leading-snug`}>
              {capabilities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          {/* II. DISPATCHES */}
          <section className="col-span-12 md:col-span-6 lg:col-span-4 lg:border-l lg:border-border lg:pl-6">
            <h2 className={columnHead}>
              <span className="text-accent mr-2">II.</span>Dispatches
            </h2>
            <div className="mt-4 space-y-4">
              {shipped.slice(0, 5).map((c) => (
                <article key={c.sha}>
                  <h3
                    className={`${serif} text-text leading-tight`}
                    style={{ fontSize: "1.05rem", fontWeight: 520 }}
                  >
                    {c.title}
                  </h3>
                  <p className={`${body} mt-1 text-text-secondary text-[14px] leading-snug`}>
                    {c.detail}
                  </p>
                  <p
                    suppressHydrationWarning
                    className="mt-1 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] uppercase text-text-muted"
                  >
                    {c.ago}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* III. LIVE */}
          <section className="col-span-12 md:col-span-6 lg:col-span-3 lg:border-l lg:border-border lg:pl-6">
            <h2 className={columnHead}>
              <span className="text-accent mr-2">III.</span>Live
            </h2>
            <div className="mt-4 space-y-4">
              {running.map((r, i) => (
                <div key={`${r.title}-${i}`}>
                  <div className="flex items-baseline gap-2">
                    <span className="text-accent text-sm">▸</span>
                    <h3
                      className={`${serif} text-text leading-tight`}
                      style={{ fontSize: "0.98rem", fontWeight: 520 }}
                    >
                      {r.title}
                    </h3>
                  </div>
                  <p className={`${body} italic pl-4 mt-0.5 text-text-secondary text-[13px] leading-snug`}>
                    {r.detail}
                  </p>
                  <p className="pl-4 mt-0.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] uppercase text-text-muted">
                    {r.status}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* IV. THIS WEEK */}
          <section className="col-span-12 md:col-span-6 lg:col-span-2 lg:border-l lg:border-border lg:pl-6">
            <h2 className={columnHead}>
              <span className="text-accent mr-2">IV.</span>This Week
            </h2>
            <dl className="mt-4 space-y-4">
              {weeklyEntries.map(([label, value]) => (
                <div key={label}>
                  <dt className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-text-muted">
                    {label}
                  </dt>
                  <dd
                    className={`${serif} text-text leading-none mt-1`}
                    style={{ fontSize: "1.85rem", fontWeight: 420 }}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      {/* Bottom hairline + ticker */}
      <div className="px-6 md:px-12 lg:px-16">
        <div className="h-px bg-text" />
      </div>
      <div className="relative h-9 overflow-hidden bg-bg">
        <div
          className={`animate-marquee flex whitespace-nowrap h-full items-center text-text-secondary ${smallCaps}`}
        >
          {tickerLoop.map((item, i) => (
            <span
              key={i}
              className="px-8 flex items-center gap-4 shrink-0"
            >
              <span className="text-accent">◆</span>
              <span>{item}</span>
            </span>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
