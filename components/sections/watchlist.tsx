"use client";

import Image from "next/image";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { Stock } from "@/lib/watchlist";
import { NoResults, Section } from "@/components/ui";

function BrandLogo({ stock }: { stock: Stock }) {
  return (
    <span
      className={`relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-[10px] border shadow-[0_1px_1px_rgba(0,0,0,0.03)] ${stock.tile}`}
    >
      {stock.logo ? (
        <Image
          src={stock.logo}
          alt=""
          width={22}
          height={22}
          className={`size-[22px] object-contain ${stock.invertLogo ? "brightness-0 invert" : ""}`}
        />
      ) : (
        <span className="text-[11px] font-bold text-neutral-700">
          {stock.ticker.slice(0, 1)}
        </span>
      )}
    </span>
  );
}

function PriceCell({ stock }: { stock: Stock }) {
  return (
    <div className="text-center">
      <p
        className={`font-mono text-[13px] leading-5 font-medium tabular-nums ${
          stock.priceUp ? "text-[#0e8a5f]" : "text-[#e5484d]"
        }`}
      >
        {stock.price}
      </p>
      <p className="mt-0.5 font-mono text-[10.5px] leading-4 tabular-nums text-neutral-600">
        {stock.change}
      </p>
    </div>
  );
}

function MarketCapCell({ stock }: { stock: Stock }) {
  return (
    <div className="hidden sm:block">
      <p className="font-mono text-[13px] leading-5 whitespace-nowrap text-neutral-900">
        {stock.marketCap}
      </p>
      <p className="mt-0.5 text-[10.5px] leading-4 text-neutral-500">Market Cap</p>
    </div>
  );
}

function NetIncomeCell({ stock }: { stock: Stock }) {
  const tone =
    stock.netIncomeTone === "positive" ? "text-[#0e8a5f]" : "text-[#e5484d]";

  return (
    <div className="hidden lg:block">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-mono text-[13px] leading-5 whitespace-nowrap text-neutral-900">
          {stock.netIncome}
        </p>
        <p
          className={`flex items-center gap-0.5 font-mono text-[11px] font-medium whitespace-nowrap ${tone}`}
        >
          {stock.netIncomeDelta}
          {stock.netIncomeTrend === "up" ? (
            <ArrowUp className="size-3" strokeWidth={2.6} />
          ) : (
            <ArrowDown className="size-3" strokeWidth={2.6} />
          )}
        </p>
      </div>
      <p className="mt-0.5 text-[10.5px] leading-4 text-neutral-500">
        {stock.netIncomeLabel}
      </p>
    </div>
  );
}

function StockRow({ stock }: { stock: Stock }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_100px] items-center gap-4 px-4 py-3 transition-colors hover:bg-neutral-50/80 sm:grid-cols-[minmax(0,1fr)_120px_150px] md:px-5 lg:grid-cols-[minmax(0,1fr)_150px_190px_280px]">
      <div className="flex min-w-0 items-center gap-3">
        <BrandLogo stock={stock} />
        <div className="min-w-0">
          <p className="truncate text-[13.5px] leading-5 font-semibold text-neutral-900">
            {stock.name}
          </p>
          <p className="mt-0.5 truncate font-mono text-[10.5px] leading-4 tracking-tight text-neutral-500 uppercase">
            {stock.exchange}: {stock.ticker}
          </p>
        </div>
      </div>
      <PriceCell stock={stock} />
      <MarketCapCell stock={stock} />
      <NetIncomeCell stock={stock} />
    </div>
  );
}

export default function WatchlistSection({
  stocks,
  query,
  onClear,
}: {
  stocks: Stock[];
  query: string;
  onClear: () => void;
}) {
  return (
    <Section>
      <div className="overflow-hidden rounded-xl border border-black/[0.07] bg-white">
        {stocks.length > 0 ? (
          <ul className="divide-y divide-black/[0.05]">
            {stocks.map((stock) => (
              <li key={stock.id}>
                <StockRow stock={stock} />
              </li>
            ))}
          </ul>
        ) : (
          <NoResults query={query} onClear={onClear} />
        )}
      </div>
      <p className="mt-3 px-1 text-[10.5px] text-neutral-400">
        {stocks.length} {stocks.length === 1 ? "company" : "companies"} · Data
        delayed by 15 minutes
      </p>
    </Section>
  );
}
