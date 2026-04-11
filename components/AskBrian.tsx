"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { Search, Send, MessageCircle, Plus } from "lucide-react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage, isTextUIPart } from "ai";

const suggestionCards: { emoji: string; text: string }[] = [
  { emoji: "🫠", text: "What broke while I was pretending to sleep?" },
  { emoji: "🔥", text: "How much money are we feeding the robots this month?" },
  { emoji: "💀", text: "Which cron job is about to ruin my morning?" },
  { emoji: "🥃", text: "Show me something that will make me pour another coffee" },
  { emoji: "🚨", text: "Did someone push to prod without telling me again?" },
  { emoji: "💊", text: "Give me the TLDR before I have to read a single log" },
];

const sidebarHistory: { title: string; date: string }[] = [
  { title: "Is the app healthy", date: "Apr 5" },
  { title: "What broke while I was pr…", date: "Mar 11" },
  { title: "Is everything functioning…", date: "Mar 9" },
];

function textFromMessage(message: UIMessage): string {
  return message.parts
    .filter(isTextUIPart)
    .map((p) => p.text)
    .join("");
}

export default function AskBrian() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState("");

  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    []
  );

  const { messages, sendMessage, status, error } = useChat({ transport });
  const busy = status === "streaming" || status === "submitted";

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const focusComposer = () => {
    inputRef.current?.focus();
    inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = input.trim();
    if (!t || busy) return;
    void sendMessage({ text: t });
    setInput("");
  };

  const onChip = (text: string) => {
    if (busy) return;
    void sendMessage({ text });
  };

  return (
    <div className="w-full max-w-5xl mx-auto rounded-[28px] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/[0.06] flex flex-col lg:flex-row min-h-[560px]">
      {/* Sidebar — cockpit */}
      <aside className="lg:w-[220px] shrink-0 bg-[#141b2d] text-[#c8d0e0] px-4 py-6 flex flex-col gap-5 border-b border-white/[0.06] lg:border-b-0 lg:border-r lg:border-white/[0.06]">
        <div>
          <p className="text-[10px] tracking-[0.2em] font-[family-name:var(--font-mono)] text-[#8b95ab] mb-2">
            ASK BRIAN
          </p>
          <p className="text-sm leading-snug text-[#aeb8cc]">
            Built at 3am. Runs on hyperFocus and spite.
          </p>
        </div>

        <button
          type="button"
          onClick={focusComposer}
          className="w-full flex items-center justify-center gap-2 rounded-full bg-[#7ec8f8] hover:bg-[#9dd6fb] text-[#0f1729] text-sm font-semibold py-2.5 px-4 transition-colors"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} aria-hidden />
          Bother Brian
        </button>

        <div className="flex-1 min-h-0">
          <p className="text-[10px] tracking-widest font-[family-name:var(--font-mono)] text-[#6b7289] mb-3">
            RECENT
          </p>
          <ul className="space-y-3">
            {sidebarHistory.map((row) => (
              <li
                key={row.title}
                className="flex gap-2.5 items-start text-left opacity-80 hover:opacity-100 transition-opacity"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#7ec8f8] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#dce3f0] leading-tight truncate">
                    {row.title}
                  </p>
                  <p className="text-[10px] text-[#6b7289] mt-0.5">{row.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main cream panel */}
      <div className="flex-1 flex flex-col bg-[#f5f5f0] text-[#1a1f2e] min-w-0">
        <div className="px-6 sm:px-10 pt-8 pb-6 border-b border-black/[0.06]">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-center lg:items-stretch">
            <div className="flex-1 w-full text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1a1f2e]/15 bg-white/60 px-3 py-1.5 text-[10px] sm:text-[11px] font-[family-name:var(--font-mono)] tracking-wide text-[#3d4a63] mb-4">
                <span className="flex gap-1" aria-hidden>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#94a3b8]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#94a3b8]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#94a3b8]" />
                </span>
                3AM BUILDS · ZERO SLEEP · ALL THE ANSWERS
              </div>
              <h3 className="font-[family-name:var(--font-ask-serif)] text-4xl sm:text-5xl font-normal text-[#0f1419] mb-4 tracking-tight">
                Ask Brian
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#3d4a63] max-w-xl mx-auto lg:mx-0">
                I built this whole thing while everyone else was asleep. I know
                every cron, every secret, every hack job holding it together. You
                want answers?{" "}
                <span className="text-[#0f1419] font-semibold">
                  I&apos;ve got receipts.
                </span>
              </p>
            </div>

            <div className="relative w-full max-w-[280px] sm:max-w-[300px] shrink-0">
              <div className="relative aspect-[400/475] rounded-[24px] overflow-hidden shadow-[0_20px_50px_rgba(15,20,41,0.18)] ring-1 ring-black/[0.08]">
                <Image
                  src="/brian-ask-portrait.png"
                  alt="Brian Kennett"
                  fill
                  className="object-cover object-[center_18%]"
                  sizes="300px"
                  priority
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1729]/25 via-transparent to-transparent"
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply font-[family-name:var(--font-mono)] text-[7px] leading-tight text-emerald-900 p-3 overflow-hidden select-none"
                  aria-hidden
                >
                  {`const cron = "3am"; // TODO: sleep\nexport async function ship() {\n  return "receipts";\n}`}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col min-h-[280px]">
          <div className="flex-1 px-6 sm:px-10 py-5 overflow-y-auto space-y-4 custom-scrollbar-ask min-h-[120px]">
            <AnimatePresence initial={false}>
              {messages.length > 0 ? (
                messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        message.role === "user"
                          ? "bg-[#1e2a45] text-[#f0f4fc] rounded-tr-md"
                          : "bg-white text-[#2d3748] shadow-sm ring-1 ring-black/[0.05] rounded-tl-md"
                      }`}
                    >
                      {textFromMessage(message)}
                    </div>
                  </motion.div>
                ))
              ) : (
                <p className="text-center text-sm text-[#7a8699] py-4">
                  Pick a prompt below or type your own — same chaos, fewer meetings.
                </p>
              )}
            </AnimatePresence>

            {busy && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 pl-1"
              >
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7ec8f8] animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#7ec8f8] animate-bounce"
                    style={{ animationDelay: "120ms" }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#7ec8f8] animate-bounce"
                    style={{ animationDelay: "240ms" }}
                  />
                </span>
                <span className="text-[11px] font-[family-name:var(--font-mono)] text-[#7a8699]">
                  THINKING AT 3AM…
                </span>
              </motion.div>
            )}

            {error && (
              <p className="text-sm text-red-700 bg-red-50/90 rounded-xl px-4 py-2 ring-1 ring-red-200/80">
                {error.message}
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="px-6 sm:px-10 pb-8 pt-2">
            <form onSubmit={onSubmit}>
              <div className="flex items-center gap-2 bg-white rounded-full pl-4 pr-1.5 py-1.5 shadow-[0_8px_30px_rgba(15,20,41,0.08)] ring-1 ring-black/[0.06]">
                <Search
                  className="w-5 h-5 text-[#94a3b8] shrink-0"
                  strokeWidth={2}
                  aria-hidden
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything…"
                  disabled={busy}
                  className="flex-1 min-w-0 bg-transparent text-[15px] text-[#1a1f2e] placeholder:text-[#9aa5b8] focus:outline-none py-2.5"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#7ec8f8] hover:bg-[#9dd6fb] disabled:opacity-45 disabled:pointer-events-none text-[#0f1729] font-semibold text-sm px-5 py-2.5 transition-colors"
                >
                  <span className="hidden sm:inline">Ask</span>
                  <Send className="w-4 h-4" strokeWidth={2.2} aria-hidden />
                </button>
              </div>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
              {suggestionCards.map((card) => (
                <motion.button
                  key={card.text}
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onChip(card.text)}
                  disabled={busy}
                  className="text-left rounded-2xl bg-white/90 hover:bg-white px-4 py-3.5 text-sm text-[#2d3748] shadow-sm ring-1 ring-black/[0.05] hover:ring-[#7ec8f8]/40 transition-all disabled:opacity-50 disabled:pointer-events-none leading-snug"
                >
                  <span className="mr-2" aria-hidden>
                    {card.emoji}
                  </span>
                  {card.text}
                </motion.button>
              ))}
            </div>

            <p className="text-center text-[11px] font-[family-name:var(--font-mono)] text-[#8b95ab] mt-6">
              Live demo — answers from the in-character model; swap in your own
              data when you wire the real cockpit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
