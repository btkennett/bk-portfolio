"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useCallback, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { useChat } from '@ai-sdk/react';

const suggestionChips = [
  "What broke while I was pretending to sleep?",
  "How much money are we feeding the robots this month?",
  "Which cron job is about to ruin my morning?",
  "Show me something that will make me pour another coffee",
  "Did someone push to prod without telling me again?",
  "Give me the TL;DR before I have to read a single log",
];

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export default function AskBrian() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const chat = useChat();
  const messages = (chat as any).messages || [];
  const isLoading = (chat as any).isLoading || false;
  const setInput = (chat as any).setInput || (() => {});
  const [localInput, setLocalInput] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalInput(e.target.value);
  };

  const handleSubmitWrapper = (e: React.FormEvent) => {
    e.preventDefault();
    if (localInput.trim()) {
      // Use the raw chat object with type assertion for this SDK version
      (chat as any).handleSubmit?.(e);
      setLocalInput("");
    }
  };

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [scrollToBottom]);

  const handleChipClick = (chip: string) => {
    setLocalInput(chip);
    setTimeout(() => {
      const fakeEvent = { preventDefault: () => {} } as React.FormEvent<HTMLFormElement>;
      handleSubmitWrapper(fakeEvent);
    }, 80);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="glass-card overflow-hidden border-accent/30 shadow-2xl">
        {/* Header - matching screenshot cockpit style */}
        <div className="bg-bg-elevated border-b border-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <div>
              <div className="font-[family-name:var(--font-display)] text-xl font-semibold text-accent tracking-tight">
                Ask Brian
              </div>
              <div className="text-[10px] font-mono text-text-muted -mt-0.5">
                3AM BUILDS • ZERO SLEEP • ALL THE ANSWERS
              </div>
            </div>
          </div>
          
          <div className="text-xs font-mono px-3 py-1 rounded-full border border-accent/30 text-accent/80">
            HYPERFOCUS MODE
          </div>
        </div>

        {/* Photo + Bio Area */}
        <div className="p-8 border-b border-border bg-gradient-to-br from-bg to-bg-elevated flex flex-col md:flex-row gap-8 items-center">
          <div className="w-48 h-48 rounded-2xl overflow-hidden border-2 border-accent/30 shadow-xl flex-shrink-0">
            <img 
              src="/brian-photo.jpg" 
              alt="Brian Kennett"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "https://picsum.photos/id/64/400/400";
              }}
            />
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/10 border border-accent/30 rounded-full text-sm mb-4">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              ONLINE • BUILT THIS WHILE YOU WERE SLEEPING
            </div>
            
            <p className="text-text-secondary leading-relaxed max-w-md mx-auto md:mx-0">
              I built this whole thing while everyone else was asleep. I know 
              every cron, every secret, every hack job holding it together. 
              You want answers? <span className="text-accent font-semibold">I&apos;ve got receipts.</span>
            </p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="h-[420px] flex flex-col">
          <div className="flex-1 p-6 overflow-y-auto space-y-6 custom-scrollbar">
            <AnimatePresence>
              {messages.length > 0 ? messages.map((message: any) => (
                <motion.div
                  key={message.id || Date.now()}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${
                      message.role === 'user'
                        ? 'bg-accent text-black rounded-tr-none'
                        : 'bg-bg-elevated border border-border text-text-secondary rounded-tl-none'
                    }`}
                  >
                    {message.content}
                  </div>
                </motion.div>
              )) : (
                <div className="text-text-muted text-center py-8">
                  No messages yet. Ask me anything.
                </div>
              )}
            </AnimatePresence>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 pl-2"
              >
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce delay-150" />
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce delay-300" />
                <span className="text-xs font-mono text-text-muted ml-2">THINKING AT 3AM...</span>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area - matches screenshot */}
          <div className="p-6 border-t border-border bg-bg-elevated">
            <form onSubmit={handleSubmitWrapper} className="relative">
              <div className="flex gap-3">
                <input
                  ref={inputRef}
                  type="text"
                  value={localInput}
                  onChange={(e) => {
                    const value = e.target.value;
                    setLocalInput(value);
                    handleInputChange(e);
                  }}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-bg border border-border focus:border-accent/50 rounded-2xl px-6 py-4 text-text placeholder:text-text-muted focus:outline-none text-[15px]"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !localInput.trim()}
                  className="px-8 bg-accent hover:bg-accent/90 disabled:bg-accent/40 text-black font-semibold rounded-2xl flex items-center justify-center transition-all active:scale-95"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>

            {/* Suggestion Chips */}
            <div className="flex flex-wrap gap-2 mt-6">
              {suggestionChips.map((chip, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChipClick(chip)}
                  disabled={isLoading}
                  className="text-xs px-4 py-2 bg-bg-card hover:bg-accent/10 border border-border hover:border-accent/30 rounded-xl text-text-secondary hover:text-text transition-colors cursor-pointer whitespace-nowrap"
                >
                  {chip}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="text-center text-text-muted text-xs font-mono mt-4">
        This is a live demo. In the real version it will be connected to my actual systems, logs, and knowledge base.
      </p>
    </div>
  );
}
