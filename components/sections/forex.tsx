"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, RefreshCcw } from "lucide-react";
import { currencies, forexPairs } from "@/lib/market-data";
import {
  Delta,
  NoResults,
  Panel,
  Section,
  SectionHeading,
} from "@/components/ui";

function decimalsFor(rate: number) {
  if (rate >= 100) return 2;
  if (rate >= 10) return 3;
  return 4;
}

function formatAmount(value: number, decimals: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export default function ForexSection({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");

  const fromCurrency =
    currencies.find((currency) => currency.code === from) ?? currencies[0];
  const toCurrency =
    currencies.find((currency) => currency.code === to) ?? currencies[1];

  const numericAmount = Number.parseFloat(amount.replace(/,/g, "")) || 0;
  const converted =
    (numericAmount / fromCurrency.rate) * toCurrency.rate;
  const unitRate = toCurrency.rate / fromCurrency.rate;
  const unitDecimals = decimalsFor(unitRate);
  const outputDecimals = converted >= 1 ? 2 : 4;

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase();
    return forexPairs.filter(
      (pair) =>
        !term ||
        `${pair.pair} ${pair.name}`.toLowerCase().includes(term),
    );
  }, [query]);

  function swap() {
    setFrom(to);
    setTo(from);
  }

  return (
    <Section>
      <SectionHeading
        title="Forex"
        description="Convert currencies and follow the major pairs."
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-neutral-500">
          <RefreshCcw className="size-3" strokeWidth={2.1} />
          Rates update live
        </span>
      </SectionHeading>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <Panel className="p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13px] font-semibold text-neutral-900">
                Currency converter
              </p>
              <p className="text-[11px] text-neutral-500">
                Mid-market rates, updated continuously
              </p>
            </div>
            <button
              type="button"
              onClick={swap}
              aria-label="Swap currencies"
              className="grid size-8 place-items-center rounded-lg border border-black/[0.09] bg-white text-neutral-600 transition hover:border-black/20 hover:text-neutral-900"
            >
              <ArrowLeftRight className="size-[15px]" strokeWidth={2} />
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="rounded-lg border border-black/[0.08] bg-neutral-50/60 p-3">
              <label
                htmlFor="forex-amount"
                className="text-[10px] font-medium tracking-wide text-neutral-400 uppercase"
              >
                Amount
              </label>
              <div className="mt-1 flex items-center gap-2">
                <input
                  id="forex-amount"
                  inputMode="decimal"
                  value={amount}
                  onChange={(event) =>
                    setAmount(event.target.value.replace(/[^0-9.,]/g, ""))
                  }
                  className="min-w-0 flex-1 bg-transparent font-mono text-[20px] leading-7 tracking-tight text-neutral-900 outline-none placeholder:text-neutral-400"
                  placeholder="0.00"
                />
                <select
                  aria-label="From currency"
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                  className="rounded-md border border-black/[0.09] bg-white px-2 py-1.5 text-[12px] font-medium text-neutral-800 outline-none transition hover:border-black/20 focus:border-neutral-300"
                >
                  {currencies.map((currency) => (
                    <option key={currency.code} value={currency.code}>
                      {currency.code}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 px-1">
              <span className="h-px flex-1 bg-black/[0.06]" />
              <span className="font-mono text-[10px] text-neutral-400">
                1 {from} = {formatAmount(unitRate, unitDecimals)} {to}
              </span>
              <span className="h-px flex-1 bg-black/[0.06]" />
            </div>

            <div className="rounded-lg border border-black/[0.08] bg-white p-3">
              <label
                htmlFor="forex-result"
                className="text-[10px] font-medium tracking-wide text-neutral-400 uppercase"
              >
                Converted
              </label>
              <div className="mt-1 flex items-center gap-2">
                <output
                  id="forex-result"
                  className="min-w-0 flex-1 truncate font-mono text-[20px] leading-7 tracking-tight text-neutral-900"
                >
                  {formatAmount(converted, outputDecimals)}
                </output>
                <select
                  aria-label="To currency"
                  value={to}
                  onChange={(event) => setTo(event.target.value)}
                  className="rounded-md border border-black/[0.09] bg-white px-2 py-1.5 text-[12px] font-medium text-neutral-800 outline-none transition hover:border-black/20 focus:border-neutral-300"
                >
                  {currencies.map((currency) => (
                    <option key={currency.code} value={currency.code}>
                      {currency.code}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <p className="mt-3 text-[10.5px] text-neutral-400">
            {fromCurrency.name} → {toCurrency.name} · Demo data
          </p>
        </Panel>

        <Panel className="p-4 sm:p-5">
          <p className="text-[13px] font-semibold text-neutral-900">
            Major pairs
          </p>
          <p className="text-[11px] text-neutral-500">Today&apos;s movement</p>

          <div className="mt-3 space-y-2">
            {forexPairs.slice(0, 5).map((pair) => {
              const up = pair.changePct >= 0;
              const width = Math.min((Math.abs(pair.changePct) / 0.5) * 100, 100);
              return (
                <div
                  key={pair.id}
                  className="flex items-center gap-3 rounded-lg border border-black/[0.05] px-2.5 py-2"
                >
                  <div className="w-[74px] shrink-0">
                    <p className="font-mono text-[11.5px] font-medium text-neutral-800">
                      {pair.pair}
                    </p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="h-1.5 overflow-hidden rounded-full bg-neutral-100">
                      <div
                        className={`h-full rounded-full ${up ? "bg-[#0e8a5f]" : "bg-[#e5484d]"}`}
                        style={{ width: `${Math.max(width, 4)}%` }}
                      />
                    </div>
                  </div>
                  <p className="w-[76px] shrink-0 text-right font-mono text-[11.5px] tabular-nums text-neutral-900">
                    {pair.rate.toFixed(pair.decimals)}
                  </p>
                  <div className="w-[62px] shrink-0 text-right">
                    <Delta value={pair.changePct} showArrow={false} />
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>

      <Panel className="mt-4 overflow-hidden">
        <div className="hidden items-center gap-4 border-b border-black/[0.06] bg-neutral-50/60 px-4 py-2 text-[10px] font-medium tracking-wide text-neutral-400 uppercase sm:grid sm:grid-cols-[minmax(0,1fr)_110px_90px_90px] lg:grid-cols-[minmax(0,1fr)_120px_100px_90px_170px]">
          <span>Pair</span>
          <span className="text-right">Rate</span>
          <span className="text-right">Change</span>
          <span className="text-right">Spread</span>
          <span className="hidden text-right lg:block">Day range</span>
        </div>

        {rows.length > 0 ? (
          <ul className="divide-y divide-black/[0.05]">
            {rows.map((pair) => {
              const span = pair.high - pair.low || 1;
              const position = Math.min(
                Math.max(((pair.rate - pair.low) / span) * 100, 3),
                97,
              );
              return (
                <li
                  key={pair.id}
                  className="grid grid-cols-[minmax(0,1fr)_100px_78px] items-center gap-4 px-4 py-3 transition-colors hover:bg-neutral-50/70 sm:grid-cols-[minmax(0,1fr)_110px_90px_90px] lg:grid-cols-[minmax(0,1fr)_120px_100px_90px_170px]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-black/[0.06] bg-neutral-50 font-mono text-[9px] font-semibold text-neutral-600">
                      {pair.pair.replace("/", "")}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[12.5px] leading-5 font-semibold text-neutral-900">
                        {pair.pair}
                      </p>
                      <p className="mt-0.5 truncate text-[10.5px] leading-4 text-neutral-500">
                        {pair.name}
                      </p>
                    </div>
                  </div>

                  <p className="text-right font-mono text-[13px] leading-5 tabular-nums text-neutral-900">
                    {pair.rate.toFixed(pair.decimals)}
                  </p>

                  <div className="flex justify-end">
                    <Delta value={pair.changePct} showArrow={false} />
                  </div>

                  <p className="hidden text-right font-mono text-[11px] tabular-nums text-neutral-500 sm:block">
                    {pair.spread.toFixed(pair.decimals)}
                  </p>

                  <div className="hidden lg:block">
                    <div className="relative h-1 rounded-full bg-neutral-100">
                      <span
                        className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-neutral-800 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
                        style={{ left: `${position}%` }}
                      />
                    </div>
                    <div className="mt-1 flex justify-between font-mono text-[9.5px] text-neutral-400">
                      <span>{pair.low.toFixed(pair.decimals)}</span>
                      <span>{pair.high.toFixed(pair.decimals)}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <NoResults query={query} onClear={onClear} />
        )}
      </Panel>

      <p className="mt-3 px-1 text-[10.5px] text-neutral-400">
        {rows.length} {rows.length === 1 ? "pair" : "pairs"} · Indicative rates
        for demonstration only
      </p>
    </Section>
  );
}
