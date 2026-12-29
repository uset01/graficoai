"use client";

import { useMemo, useState } from "react";
import { Boxes } from "lucide-react";
import {
  commodities,
  type Commodity,
  type CommodityCategory,
} from "@/lib/market-data";
import {
  Delta,
  FilterChip,
  NoResults,
  Panel,
  Section,
  SectionHeading,
  Sparkline,
} from "@/components/ui";

type Filter = "All" | CommodityCategory;

const categories: Filter[] = ["All", "Energy", "Metals", "Agriculture"];

const categoryStyles: Record<CommodityCategory, string> = {
  Energy: "border-amber-100 bg-amber-50 text-amber-700",
  Metals: "border-slate-200 bg-slate-50 text-slate-600",
  Agriculture: "border-lime-100 bg-lime-50 text-lime-700",
};

function deriveSpark(item: Commodity) {
  const seed = item.id.charCodeAt(0) + (item.id.charCodeAt(1) || 0);
  const position = (item.price - item.low) / (item.high - item.low || 1);

  return Array.from({ length: 12 }, (_, index) => {
    const drift = position * (index / 11);
    const wave = Math.sin((index + seed) * 0.85) * 0.14;
    return 0.2 + drift * 0.7 + wave;
  });
}

function formatPrice(item: Commodity) {
  return item.price.toLocaleString("en-US", {
    minimumFractionDigits: item.decimals,
    maximumFractionDigits: item.decimals,
  });
}

function RangeBar({ item }: { item: Commodity }) {
  const span = item.high - item.low || 1;
  const position = Math.min(
    Math.max(((item.price - item.low) / span) * 100, 3),
    97,
  );

  return (
    <div>
      <div className="relative h-1 rounded-full bg-neutral-100">
        <span
          className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-neutral-800 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
          style={{ left: `${position}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between font-mono text-[9.5px] text-neutral-400">
        <span>{item.low.toLocaleString("en-US")}</span>
        <span>{item.high.toLocaleString("en-US")}</span>
      </div>
    </div>
  );
}

export default function CommoditiesSection({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  const [filter, setFilter] = useState<Filter>("All");

  const counts = useMemo(() => {
    const base: Record<Filter, number> = {
      All: commodities.length,
      Energy: 0,
      Metals: 0,
      Agriculture: 0,
    };
    for (const item of commodities) base[item.category] += 1;
    return base;
  }, []);

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase();
    return commodities.filter(
      (item) =>
        (filter === "All" || item.category === filter) &&
        (!term ||
          `${item.name} ${item.symbol} ${item.category}`
            .toLowerCase()
            .includes(term)),
    );
  }, [filter, query]);

  const highlights = useMemo(() => {
    const pick = (id: string) =>
      commodities.find((item) => item.id === id) as Commodity;
    return [pick("gc"), pick("cl"), pick("brn")];
  }, []);

  return (
    <Section>
      <SectionHeading
        title="Commodities"
        description="Energy, metals and agriculture futures in one place."
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-neutral-500">
          <span className="size-1.5 rounded-full bg-amber-500" />
          Futures · delayed
        </span>
      </SectionHeading>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {highlights.map((item) => (
          <Panel key={item.id} className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11.5px] font-medium text-neutral-500">
                  {item.name}
                </p>
                <p className="mt-1 font-mono text-[19px] leading-6 tracking-tight text-neutral-900">
                  {formatPrice(item)}
                </p>
              </div>
              <span className="rounded-md border border-black/[0.06] bg-neutral-50 px-1.5 py-0.5 font-mono text-[9.5px] text-neutral-500">
                {item.symbol}
              </span>
            </div>
            <div className="mt-2 flex items-end justify-between gap-2">
              <div>
                <Delta value={item.changePct} />
                <p className="mt-0.5 text-[10px] text-neutral-400">
                  {item.unit}
                </p>
              </div>
              <Sparkline
                data={deriveSpark(item)}
                positive={item.changePct >= 0}
                className="h-8 w-[88px]"
              />
            </div>
          </Panel>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {categories.map((option) => (
          <FilterChip
            key={option}
            active={filter === option}
            onClick={() => setFilter(option)}
          >
            {option} <span className="opacity-50">{counts[option]}</span>
          </FilterChip>
        ))}
      </div>

      <Panel className="mt-3 overflow-hidden">
        <div className="hidden items-center gap-4 border-b border-black/[0.06] bg-neutral-50/60 px-4 py-2 text-[10px] font-medium tracking-wide text-neutral-400 uppercase sm:grid sm:grid-cols-[minmax(0,1fr)_110px_90px_90px] lg:grid-cols-[minmax(0,1fr)_130px_100px_150px_110px]">
          <span>Contract</span>
          <span className="text-right">Last</span>
          <span className="text-right">Change</span>
          <span className="hidden text-right lg:block">52w range</span>
          <span className="hidden text-right sm:block">YTD</span>
        </div>

        {rows.length > 0 ? (
          <ul className="divide-y divide-black/[0.05]">
            {rows.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-[minmax(0,1fr)_96px_76px] items-center gap-4 px-4 py-3 transition-colors hover:bg-neutral-50/70 sm:grid-cols-[minmax(0,1fr)_110px_90px_90px] lg:grid-cols-[minmax(0,1fr)_130px_100px_150px_110px]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-black/[0.06] bg-neutral-50 text-neutral-500">
                    <Boxes className="size-4" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] leading-5 font-semibold text-neutral-900">
                      {item.name}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 truncate font-mono text-[10.5px] leading-4 text-neutral-500 uppercase">
                      {item.symbol}
                      <span
                        className={`rounded border px-1 py-px font-sans text-[9px] font-medium normal-case ${categoryStyles[item.category]}`}
                      >
                        {item.category}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-mono text-[13px] leading-5 tabular-nums text-neutral-900">
                    {formatPrice(item)}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-4 text-neutral-400">
                    {item.unit}
                  </p>
                </div>

                <div className="flex justify-end">
                  <Delta value={item.changePct} showArrow={false} />
                </div>

                <div className="hidden lg:block">
                  <RangeBar item={item} />
                </div>

                <div className="hidden justify-end sm:flex">
                  <Delta value={item.ytd} showArrow={false} />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <NoResults query={query} onClear={onClear} />
        )}
      </Panel>

      <p className="mt-3 px-1 text-[10.5px] text-neutral-400">
        {rows.length} {rows.length === 1 ? "contract" : "contracts"} · Prices
        delayed by 10 minutes · Ranges over the last 52 weeks
      </p>
    </Section>
  );
}
