"use client";

import { useMemo, useState } from "react";
import { indices, movers, sectors } from "@/lib/market-data";
import {
  Delta,
  LogoTile,
  NoResults,
  Panel,
  Section,
  SectionHeading,
  Segmented,
  Sparkline,
} from "@/components/ui";

type MoversMode = "gainers" | "losers" | "active";

export default function MarketsSection({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  const [mode, setMode] = useState<MoversMode>("gainers");

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = movers.filter(
      (mover) =>
        !term ||
        `${mover.name} ${mover.symbol}`.toLowerCase().includes(term),
    );

    if (mode === "gainers") return [...list].sort((a, b) => b.changePct - a.changePct);
    if (mode === "losers") return [...list].sort((a, b) => a.changePct - b.changePct);
    return [...list].sort(
      (a, b) => parseFloat(b.volume) - parseFloat(a.volume),
    );
  }, [mode, query]);

  return (
    <Section>
      <SectionHeading
        title="Markets"
        description="Indices, sectors and the biggest movers today."
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0e8a5f]/20 bg-[#0e8a5f]/[0.06] px-2.5 py-1 text-[11px] font-medium text-[#0e8a5f]">
          <span className="size-1.5 rounded-full bg-[#0e8a5f]" />
          US markets open
        </span>
      </SectionHeading>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {indices.map((index) => (
          <Panel key={index.id} className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11.5px] font-medium text-neutral-500">
                  {index.name}
                </p>
                <p className="mt-1 font-mono text-[19px] leading-6 tracking-tight text-neutral-900">
                  {index.value}
                </p>
              </div>
              <span className="rounded-md border border-black/[0.06] bg-neutral-50 px-1.5 py-0.5 font-mono text-[9.5px] text-neutral-500">
                {index.symbol}
              </span>
            </div>
            <div className="mt-2 flex items-end justify-between gap-2">
              <div>
                <Delta value={index.changePct} />
                <p className="mt-0.5 font-mono text-[10px] text-neutral-400">
                  {index.change} pts
                </p>
              </div>
              <Sparkline
                data={index.spark}
                positive={index.changePct >= 0}
                className="h-8 w-[88px]"
              />
            </div>
          </Panel>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <Panel className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-3">
            <div>
              <p className="text-[13px] font-semibold text-neutral-900">
                Top movers
              </p>
              <p className="text-[11px] text-neutral-500">S&P 500 · today</p>
            </div>
            <Segmented
              options={[
                { value: "gainers", label: "Gainers" },
                { value: "losers", label: "Losers" },
                { value: "active", label: "Most active" },
              ]}
              value={mode}
              onChange={setMode}
            />
          </div>

          {rows.length > 0 ? (
            <div>
              {rows.map((mover) => (
                <div
                  key={mover.id}
                  className="grid grid-cols-[minmax(0,1fr)_84px_88px] items-center gap-3 border-b border-black/[0.04] px-4 py-2.5 transition-colors last:border-0 hover:bg-neutral-50/70 sm:grid-cols-[minmax(0,1fr)_90px_90px_70px]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <LogoTile
                      src={mover.logo}
                      tile={mover.tile}
                      invert={mover.invert}
                      fallback={mover.symbol}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-medium text-neutral-900">
                        {mover.name}
                      </p>
                      <p className="font-mono text-[10px] text-neutral-400 uppercase">
                        {mover.symbol}
                      </p>
                    </div>
                  </div>
                  <p className="text-right font-mono text-[12.5px] tabular-nums text-neutral-900">
                    {mover.price}
                  </p>
                  <div className="flex justify-end">
                    <Delta value={mover.changePct} />
                  </div>
                  <p className="hidden text-right font-mono text-[11px] text-neutral-500 sm:block">
                    {mover.volume}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <NoResults query={query} onClear={onClear} />
          )}

          <div className="flex items-center justify-between px-4 py-2.5 text-[10.5px] text-neutral-400">
            <span>Prices delayed by 15 minutes</span>
            <span className="hidden sm:inline">Volume</span>
          </div>
        </Panel>

        <Panel className="p-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold text-neutral-900">
              Sector performance
            </p>
            <span className="text-[10.5px] text-neutral-400">Today</span>
          </div>
          <div className="mt-3 space-y-2.5">
            {sectors.map((sector) => {
              const up = sector.changePct >= 0;
              const width = Math.min(
                (Math.abs(sector.changePct) / 1.4) * 100,
                100,
              );
              return (
                <div key={sector.name}>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-[11.5px] text-neutral-600">
                      {sector.name}
                    </p>
                    <p
                      className={`font-mono text-[11px] font-medium tabular-nums ${
                        up ? "text-[#0e8a5f]" : "text-[#e5484d]"
                      }`}
                    >
                      {up ? "+" : ""}
                      {sector.changePct.toFixed(2)}%
                    </p>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-neutral-100">
                    <div
                      className={`h-full rounded-full ${up ? "bg-[#0e8a5f]" : "bg-[#e5484d]"}`}
                      style={{ width: `${Math.max(width, 4)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 border-t border-black/[0.06] pt-3 text-[10.5px] text-neutral-400">
            8 sectors tracked · 4 advancing, 4 declining
          </p>
        </Panel>
      </div>
    </Section>
  );
}
