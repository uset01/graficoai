"use client";

import { useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";

export default function LisaAssistant({
  className = "",
}: {
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState("");

  return (
    <div className={`z-40 ${className}`}>
      {open && (
        <div className="absolute right-0 bottom-14 w-[318px] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.35)]">
          <div className="flex items-center gap-2.5 border-b border-black/[0.06] px-4 py-3">
            <span className="grid size-7 place-items-center rounded-lg bg-neutral-900 text-white">
              <Sparkles className="size-4" strokeWidth={1.8} />
            </span>
            <div className="leading-tight">
              <p className="text-[13px] font-semibold text-neutral-900">Lisa</p>
              <p className="text-[10.5px] text-neutral-400">
                AI research assistant
              </p>
            </div>
          </div>
          <div className="space-y-2 px-4 py-3">
            <p className="text-[12px] leading-relaxed text-neutral-500">
              Ask anything about this watchlist — compare valuations, summarize
              the latest quarters or dig into a single company.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {["Compare valuations", "Latest quarters", "Best performer"].map(
                (suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setPrompt(suggestion)}
                    className="rounded-full border border-black/10 bg-neutral-50 px-2.5 py-1 text-[11px] text-neutral-600 transition hover:border-black/20 hover:bg-white"
                  >
                    {suggestion}
                  </button>
                ),
              )}
            </div>
          </div>
          <form
            className="flex items-center gap-2 border-t border-black/[0.06] p-2.5"
            onSubmit={(event) => {
              event.preventDefault();
              setPrompt("");
            }}
          >
            <input
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Ask Lisa..."
              className="min-w-0 flex-1 rounded-lg bg-neutral-100/80 px-3 py-1.5 text-[12px] text-neutral-800 outline-none placeholder:text-neutral-400 focus:bg-neutral-100"
            />
            <button
              type="submit"
              aria-label="Send"
              className="grid size-7 place-items-center rounded-lg bg-neutral-900 text-white transition hover:bg-neutral-700"
            >
              <ArrowUp className="size-3.5" strokeWidth={2.4} />
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex h-10 items-center gap-2 rounded-full bg-[#0b0b0c] pr-5 pl-4 text-[13px] font-medium text-white shadow-[0_10px_28px_-6px_rgba(0,0,0,0.45)] transition hover:bg-neutral-800 active:scale-[0.98]"
      >
        <Sparkles className="size-[15px]" strokeWidth={2} />
        Lisa
      </button>
    </div>
  );
}
