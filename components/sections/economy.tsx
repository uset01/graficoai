"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Earth } from "lucide-react";
import {
  countryIndicators,
  economyIndicators,
  economySeries,
} from "@/lib/market-data";
import {
  NoResults,
  Panel,
  Section,
  SectionHeading,
  Segmented,
} from "@/components/ui";

type SeriesKey = "gdp" | "cpi" | "unemployment";

const seriesMeta: Record<
  SeriesKey,
  { label: string; short: string; color: string; note: string }
> = {
  gdp: {
    label: "GDP growth",
    short: "GDP",
    color: "bg-[#0e8a5f]",
    note: "Quarter over quarter, annualized",
  },
  cpi: {
    label: "Inflation",
    short: "CPI",
    color: "bg-[#c2410c]",
    note: "Consumer price index, year over year",
  },
  unemployment: {
    label: "Unemployment",
    short: "Unemp.",
    color: "bg-[#3b5bdb]",
    note: "Share of the labor force without work",
  },
};

export default function EconomySection({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  const [series, setSeries] = useState<SeriesKey>("gdp");

  const points = economySeries[series];
  const meta = seriesMeta[series];
  const max = Math.max(...points.map((point) => point.value)) * 1.15;
  const latest = points[points.length - 1];
  const previous = points[points.length - 2];
  const delta = latest.value - previous.value;
  const average =
    points.reduce((sum, point) => sum + point.value, 0) / points.length;
  const peak = Math.max(...points.map((point) => point.value));
  const low = Math.min(...points.map((point) => point.value));

  const countries = useMemo(() => {
    const term = query.trim().toLowerCase();
    return countryIndicators.filter(
      (country) =>
        !term ||
        `${country.country} ${country.code}`.toLowerCase().includes(term),
    );
  }, [query]);

  return (
    <Section>
      <SectionHeading
        title="Economy"
        description="Growth, inflation and labor data across major economies."
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-neutral-500">
          <Earth className="size-3" strokeWidth={2.1} />
          Q3 2026 · latest release
        </span>
      </SectionHeading>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {economyIndicators.map((indicator) => (
          <Panel key={indicator.id} className="p-4">
            <p className="text-[11.5px] font-medium text-neutral-500">
              {indicator.label}
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <p className="font-mono text-[21px] leading-7 tracking-tight text-neutral-900">
                {indicator.value}
              </p>
              <span
                className={`inline-flex items-center gap-0.5 font-mono text-[11px] font-medium ${
                  indicator.positive ? "text-[#0e8a5f]" : "text-[#e5484d]"
                }`}
              >
                {indicator.change > 0 ? "+" : ""}
                {indicator.change.toFixed(2)}
                {indicator.positive ? (
                  <ArrowUpRight className="size-3" strokeWidth={2.6} />
                ) : (
                  <ArrowDownRight className="size-3" strokeWidth={2.6} />
                )}
              </span>
            </div>
            <p className="mt-1 text-[10.5px] text-neutral-400">
              {indicator.period} · {indicator.hint}
            </p>
          </Panel>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel className="p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-[13px] font-semibold text-neutral-900">
                {meta.label}
              </p>
              <p className="text-[11px] text-neutral-500">{meta.note}</p>
            </div>
            <Segmented
              options={[
                { value: "gdp", label: "GDP" },
                { value: "cpi", label: "CPI" },
                { value: "unemployment", label: "Unemployment" },
              ]}
              value={series}
              onChange={setSeries}
            />
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <p className="font-mono text-[26px] leading-8 tracking-tight text-neutral-900">
              {latest.value.toFixed(1)}%
            </p>
            <span
              className={`font-mono text-[11.5px] font-medium ${
                delta >= 0 ? "text-[#0e8a5f]" : "text-[#e5484d]"
              }`}
            >
              {delta >= 0 ? "+" : ""}
              {delta.toFixed(1)} pts
            </span>
            <span className="text-[11px] text-neutral-400">
              vs. prior quarter
            </span>
          </div>

          <div className="mt-4 flex h-[168px] items-end gap-2 sm:gap-3">
            {points.map((point) => {
              const height = Math.max((point.value / max) * 100, 6);
              const isLatest = point.label === latest.label;
              return (
                <div
                  key={point.label}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isLatest
                        ? "font-semibold text-neutral-900"
                        : "text-neutral-400"
                    }`}
                  >
                    {point.value.toFixed(1)}
                  </span>
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className={`w-full rounded-t-[5px] ${meta.color} ${
                        isLatest ? "" : "opacity-25"
                      }`}
                      style={{ height: `${height}%` }}
                      title={`${point.label}: ${point.value}%`}
                    />
                  </div>
                  <span
                    className={`text-[9.5px] whitespace-nowrap ${
                      isLatest
                        ? "font-medium text-neutral-700"
                        : "text-neutral-400"
                    }`}
                  >
                    {point.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-black/[0.06] pt-3">
            {[
              { label: "Average", value: average },
              { label: "Peak", value: peak },
              { label: "Low", value: low },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-[10px] tracking-wide text-neutral-400 uppercase">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-mono text-[13px] text-neutral-800">
                  {stat.value.toFixed(1)}%
                </p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold text-neutral-900">
              Policy rates
            </p>
            <span className="text-[10.5px] text-neutral-400">Central banks</span>
          </div>
          <div className="mt-3 space-y-2.5">
            {countryIndicators.slice(0, 5).map((country) => {
              const tightening = country.trend === "up";
              return (
                <div key={country.code} className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-black/[0.06] bg-neutral-50 font-mono text-[9.5px] font-semibold text-neutral-600">
                    {country.code}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-medium text-neutral-800">
                      {country.country}
                    </p>
                    <p className="text-[10px] text-neutral-400">
                      {tightening ? "Tightening bias" : "Easing bias"}
                    </p>
                  </div>
                  <p className="font-mono text-[12.5px] tabular-nums text-neutral-900">
                    {country.rate}
                  </p>
                  <span
                    className={`rounded-md border px-1.5 py-0.5 text-[9.5px] font-medium ${
                      tightening
                        ? "border-[#e5484d]/20 bg-[#e5484d]/[0.06] text-[#c03539]"
                        : "border-[#0e8a5f]/20 bg-[#0e8a5f]/[0.06] text-[#0e8a5f]"
                    }`}
                  >
                    {tightening ? "Hike" : "Cut"}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-4 border-t border-black/[0.06] pt-3 text-[10.5px] text-neutral-400">
            Next decisions: Fed Dec 17 · ECB Dec 18 · BoJ Dec 19
          </p>
        </Panel>
      </div>

      <Panel className="mt-4 overflow-hidden">
        <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-3">
          <div>
            <p className="text-[13px] font-semibold text-neutral-900">
              Country overview
            </p>
            <p className="text-[11px] text-neutral-500">
              Key macro indicators, latest reading
            </p>
          </div>
          <span className="hidden text-[10.5px] text-neutral-400 sm:block">
            GDP · CPI · Unemployment · Rate
          </span>
        </div>

        <div className="hidden items-center gap-4 border-b border-black/[0.06] bg-neutral-50/60 px-4 py-2 text-[10px] font-medium tracking-wide text-neutral-400 uppercase sm:grid sm:grid-cols-[minmax(0,1fr)_80px_80px_110px_80px]">
          <span>Country</span>
          <span className="text-right">GDP</span>
          <span className="text-right">CPI</span>
          <span className="text-right">Unemployment</span>
          <span className="text-right">Rate</span>
        </div>

        {countries.length > 0 ? (
          <ul className="divide-y divide-black/[0.05]">
            {countries.map((country) => (
              <li
                key={country.code}
                className="grid grid-cols-[minmax(0,1fr)_48px_48px_58px] items-center gap-2 px-4 py-3 transition-colors hover:bg-neutral-50/70 sm:grid-cols-[minmax(0,1fr)_80px_80px_110px_80px] sm:gap-4"
              >
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-black/[0.06] bg-neutral-50 font-mono text-[9.5px] font-semibold text-neutral-600">
                    {country.code}
                  </span>
                  <p className="truncate text-[13px] font-medium text-neutral-900">
                    {country.country}
                  </p>
                </div>
                <p className="text-right font-mono text-[12px] tabular-nums text-neutral-800">
                  {country.gdp}
                </p>
                <p className="text-right font-mono text-[12px] tabular-nums text-neutral-800">
                  {country.cpi}
                </p>
                <p className="hidden text-right font-mono text-[12px] tabular-nums text-neutral-800 sm:block">
                  {country.unemployment}
                </p>
                <p className="text-right font-mono text-[12px] tabular-nums text-neutral-800">
                  {country.rate}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <NoResults query={query} onClear={onClear} />
        )}
      </Panel>

      <p className="mt-3 px-1 text-[10.5px] text-neutral-400">
        {countries.length} of {countryIndicators.length} economies · Source:
        demo dataset
      </p>
    </Section>
  );
}
