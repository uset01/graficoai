"use client";

import { useMemo, useState } from "react";
import { Bitcoin } from "lucide-react";
import { coins, type Coin } from "@/lib/market-data";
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

type SortKey = "cap" | "24h" | "7d";

function parseMoney(value: string) {
  const number = parseFloat(value.replace(/[$,]/g, ""));
  if (value.endsWith("T")) return number * 1_000_000;
  if (value.endsWith("B")) return number * 1_000;
  if (value.endsWith("M")) return number;
  return number;
}

const stats = [
  {
    id: "cap",
    label: "Total market cap",
    value: "$3.24T",
    changePct: 1.82,
    spark: [42, 44, 43, 46, 45, 48, 47, 50, 49, 52, 51, 54],
  },
  {
    id: "volume",
    label: "24h volume",
    value: "$112.4B",
    changePct: -4.21,
    spark: [55, 52, 54, 51, 53, 49, 50, 47, 48, 45, 46, 44],
  },
  {
    id: "dominance",
    label: "BTC dominance",
    value: "58.4%",
    changePct: 0.34,
    spark: [44, 44, 45, 44, 46, 45, 47, 46, 48, 47, 49, 49],
  },
];

export default function CryptoSection({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  const [sort, setSort] = useState<SortKey>("cap");

  const rows = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = coins.filter(
      (coin) =>
        !term ||
        `${coin.name} ${coin.symbol}`.toLowerCase().includes(term),
    );

    return [...filtered].sort((a, b) => {
      if (sort === "24h") return b.change24h - a.change24h;
      if (sort === "7d") return b.change7d - a.change7d;
      return parseMoney(b.marketCap) - parseMoney(a.marketCap);
    });
  }, [query, sort]);

  const totalCap = useMemo(
    () => rows.reduce((sum, coin) => sum + parseMoney(coin.marketCap), 0),
    [rows],
  );

  const capLabel =
    totalCap >= 1_000_000
      ? `$${(totalCap / 1_000_000).toFixed(2)}T`
      : `$${(totalCap / 1_000).toFixed(1)}B`;

  return (
    <Section>
      <SectionHeading
        title="Crypto"
        description="Live prices for the largest digital assets by market cap."
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f7931a]/25 bg-[#f7931a]/[0.07] px-2.5 py-1 text-[11px] font-medium text-[#a35b00]">
          <Bitcoin className="size-3" strokeWidth={2.2} />
          24/7 market
        </span>
      </SectionHeading>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {stats.map((stat) => (
          <Panel key={stat.id} className="p-4">
            <p className="text-[11.5px] font-medium text-neutral-500">
              {stat.label}
            </p>
            <div className="mt-1 flex items-end justify-between gap-2">
              <div>
                <p className="font-mono text-[19px] leading-6 tracking-tight text-neutral-900">
                  {stat.value}
                </p>
                <p className="mt-1 flex items-center gap-1 text-[10.5px] text-neutral-400">
                  <Delta value={stat.changePct} showArrow={false} />
                  <span>24h</span>
                </p>
              </div>
              <Sparkline
                data={stat.spark}
                positive={stat.changePct >= 0}
                className="h-8 w-[80px]"
              />
            </div>
          </Panel>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] text-neutral-500">
          {rows.length} assets ·{" "}
          <span className="font-mono text-neutral-700">{capLabel}</span>{" "}
          combined cap
        </p>
        <Segmented
          options={[
            { value: "cap", label: "Market cap" },
            { value: "24h", label: "24h" },
            { value: "7d", label: "7d" },
          ]}
          value={sort}
          onChange={setSort}
        />
      </div>

      <Panel className="mt-3 overflow-hidden">
        <div className="hidden items-center gap-4 border-b border-black/[0.06] bg-neutral-50/60 px-4 py-2 text-[10px] font-medium tracking-wide text-neutral-400 uppercase sm:grid sm:grid-cols-[minmax(0,1fr)_110px_90px_90px] lg:grid-cols-[minmax(0,1fr)_120px_90px_90px_120px_110px]">
          <span>Asset</span>
          <span className="text-right">Price</span>
          <span className="text-right">24h</span>
          <span className="text-right">7d</span>
          <span className="hidden text-right lg:block">Market cap</span>
          <span className="hidden text-right lg:block">Last 7 days</span>
        </div>

        {rows.length > 0 ? (
          <ul className="divide-y divide-black/[0.05]">
            {rows.map((coin: Coin) => (
              <li
                key={coin.id}
                className="grid grid-cols-[minmax(0,1fr)_100px_80px] items-center gap-4 px-4 py-3 transition-colors hover:bg-neutral-50/70 sm:grid-cols-[minmax(0,1fr)_110px_90px_90px] lg:grid-cols-[minmax(0,1fr)_120px_90px_90px_120px_110px]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <LogoTile
                    src={coin.logo}
                    tile={coin.tile}
                    fallback={coin.symbol}
                    size="size-9"
                    imgSize="size-5"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] leading-5 font-semibold text-neutral-900">
                      {coin.name}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10.5px] leading-4 text-neutral-500 uppercase">
                      {coin.symbol}
                    </p>
                  </div>
                </div>

                <p className="text-right font-mono text-[13px] leading-5 tabular-nums text-neutral-900">
                  {coin.price}
                </p>

                <div className="flex justify-end">
                  <Delta value={coin.change24h} showArrow={false} />
                </div>

                <div className="hidden justify-end sm:flex">
                  <Delta value={coin.change7d} showArrow={false} />
                </div>

                <p className="hidden text-right font-mono text-[12.5px] tabular-nums text-neutral-600 lg:block">
                  {coin.marketCap}
                </p>

                <div className="hidden justify-end lg:flex">
                  <Sparkline
                    data={coin.spark}
                    positive={coin.change7d >= 0}
                    className="h-7 w-[92px]"
                  />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <NoResults query={query} onClear={onClear} />
        )}
      </Panel>

      <p className="mt-3 px-1 text-[10.5px] text-neutral-400">
        Prices update every 60 seconds · Market cap in USD · Not investment
        advice
      </p>
    </Section>
  );
}
