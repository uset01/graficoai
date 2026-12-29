"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bitcoin,
  Bookmark,
  Boxes,
  Calendar,
  Clock,
  Earth,
  Globe,
  MessageSquare,
  Plus,
  RefreshCcw,
  Search,
  Share2,
  Users,
  X,
} from "lucide-react";
import { marketTabs, watchlists } from "@/lib/watchlist";
import WatchlistSection from "@/components/sections/watchlist";
import MarketsSection from "@/components/sections/markets";
import CalendarSection from "@/components/sections/calendar";
import CommoditiesSection from "@/components/sections/commodities";
import CryptoSection from "@/components/sections/crypto";
import ForexSection from "@/components/sections/forex";
import EconomySection from "@/components/sections/economy";

function LogoMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4.6 15.8c2.1 0 2.9-2.9 5-2.9s2.4 2.9 4.5 2.9 2.8-3.9 5.3-3.9"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.6 19.2h14.8"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="17.4" cy="7.6" r="1.5" fill="white" />
    </svg>
  );
}

function NavIcon({
  icon,
  active = false,
}: {
  icon: (typeof marketTabs)[number]["icon"];
  active?: boolean;
}) {
  const className = "size-[15px] shrink-0";
  switch (icon) {
    case "bookmark":
      return (
        <Bookmark
          className={className}
          strokeWidth={1.9}
          fill={active ? "currentColor" : "none"}
        />
      );
    case "globe":
      return <Globe className={className} strokeWidth={1.9} />;
    case "calendar":
      return <Calendar className={className} strokeWidth={1.9} />;
    case "boxes":
      return <Boxes className={className} strokeWidth={1.9} />;
    case "bitcoin":
      return <Bitcoin className={className} strokeWidth={1.9} />;
    case "fx":
      return <RefreshCcw className={className} strokeWidth={1.9} />;
    case "earth":
      return <Earth className={className} strokeWidth={1.9} />;
  }
}

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("watchlist");
  const [activeList, setActiveList] = useState("delta-usa");
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "Escape") {
        searchRef.current?.blur();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const currentList =
    watchlists.find((list) => list.id === activeList) ?? watchlists[0];

  const filteredStocks = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return currentList.stocks;
    return currentList.stocks.filter((stock) =>
      `${stock.name} ${stock.ticker} ${stock.exchange}`
        .toLowerCase()
        .includes(term),
    );
  }, [currentList, query]);

  function clearSearch() {
    setQuery("");
    searchRef.current?.focus();
  }

  function selectSection(id: string) {
    setActiveSection(id);
    setQuery("");
  }

  return (
    <div className="flex min-h-dvh w-full flex-col bg-white">
      {/* Header */}
      <header className="w-full">
        <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
          <a
            href="#"
            aria-label="Grafico home"
            className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-[#0a0a0a]"
          >
            <LogoMark className="size-[19px]" />
          </a>

          <div className="ml-1 flex min-w-0 max-w-[420px] flex-1 items-center md:ml-12">
            <div className="relative flex w-full items-center">
              <Search className="pointer-events-none absolute left-3 size-[15px] text-neutral-400" />
              <input
                ref={searchRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search"
                aria-label="Search companies, assets and events"
                className="h-9 w-full rounded-lg border border-black/[0.08] bg-white pr-14 pl-9 text-[12.5px] text-neutral-800 outline-none transition-colors placeholder:text-neutral-400 hover:border-black/[0.14] focus:border-neutral-300 focus:ring-2 focus:ring-neutral-900/[0.04]"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    searchRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 grid size-5 place-items-center rounded text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-600"
                >
                  <X className="size-3.5" />
                </button>
              ) : (
                <span className="pointer-events-none absolute right-3 hidden text-[11px] tracking-wide text-neutral-400 sm:block">
                  ⌘ K
                </span>
              )}
            </div>
          </div>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Account menu"
              className="rounded-full ring-1 ring-black/[0.08] transition hover:ring-black/20"
            >
              <Image
                src="/avatar.jpg"
                alt="Profile"
                width={28}
                height={28}
                className="size-7 rounded-full object-cover"
              />
            </button>
            <button
              type="button"
              aria-label="Recent activity"
              className="grid size-8 place-items-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-800"
            >
              <Clock className="size-[17px]" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {/* Main navigation */}
      <nav className="w-full border-b border-black/[0.07]">
        <div className="no-scrollbar mx-auto flex max-w-[1280px] gap-0.5 overflow-x-auto px-1 sm:px-3 lg:px-5">
          {marketTabs.map((tab) => {
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => selectSection(tab.id)}
                className={`relative flex shrink-0 items-center gap-2 px-3 py-3 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-neutral-900"
                    : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                <NavIcon icon={tab.icon} active={isActive} />
                {tab.label}
                {isActive && (
                  <span className="absolute inset-x-2 -bottom-px h-[2px] rounded-full bg-neutral-900" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Secondary toolbar */}
      {activeSection === "watchlist" && (
        <div className="w-full border-b border-black/[0.04] bg-[#f7f7f8]">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1">
              {watchlists.map((list) => {
                const isActive = activeList === list.id;
                return (
                  <button
                    key={list.id}
                    type="button"
                    onClick={() => setActiveList(list.id)}
                    className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                      isActive
                        ? "border border-[#bcdcf5] bg-white text-[#0070c4] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                        : "border border-transparent text-neutral-500 hover:bg-black/[0.035] hover:text-neutral-800"
                    }`}
                  >
                    {list.showMembers && (
                      <Users
                        className={`hidden size-[14px] sm:block ${isActive ? "text-[#0070c4]" : "text-neutral-400"}`}
                        strokeWidth={1.9}
                      />
                    )}
                    {list.label}
                  </button>
                );
              })}
            </div>

            <div className="ml-auto flex items-center gap-1.5">
              <button
                type="button"
                className="flex h-8 items-center gap-1.5 rounded-lg border border-black/[0.09] bg-white px-2.5 text-[12px] font-medium text-neutral-700 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:border-black/[0.16] hover:text-neutral-900"
              >
                <MessageSquare
                  className="size-[14px] text-neutral-500"
                  strokeWidth={1.9}
                />
                <span className="hidden sm:inline">Discussion</span>
              </button>
              <button
                type="button"
                className="flex h-8 items-center gap-1.5 rounded-lg border border-black/[0.09] bg-white px-2.5 text-[12px] font-medium text-neutral-700 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:border-black/[0.16] hover:text-neutral-900"
              >
                <Plus
                  className="size-[14px] text-neutral-500"
                  strokeWidth={2.1}
                />
                <span className="hidden sm:inline">Create Watchlist</span>
              </button>
              <button
                type="button"
                aria-label="Share watchlist"
                className="grid size-8 place-items-center rounded-lg text-neutral-500 transition hover:bg-black/[0.05] hover:text-neutral-800"
              >
                <Share2 className="size-[15px]" strokeWidth={1.9} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      {activeSection === "watchlist" ? (
        <WatchlistSection
          stocks={filteredStocks}
          query={query}
          onClear={clearSearch}
        />
      ) : activeSection === "markets" ? (
        <MarketsSection query={query} onClear={clearSearch} />
      ) : activeSection === "calendar" ? (
        <CalendarSection query={query} onClear={clearSearch} />
      ) : activeSection === "commodities" ? (
        <CommoditiesSection query={query} onClear={clearSearch} />
      ) : activeSection === "crypto" ? (
        <CryptoSection query={query} onClear={clearSearch} />
      ) : activeSection === "forex" ? (
        <ForexSection query={query} onClear={clearSearch} />
      ) : (
        <EconomySection query={query} onClear={clearSearch} />
      )}
    </div>
  );
}
