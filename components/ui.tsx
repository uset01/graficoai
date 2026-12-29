import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, Search } from "lucide-react";

export const UP = "text-[#0e8a5f]";
export const DOWN = "text-[#e5484d]";

export function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1280px] flex-1 px-4 pt-5 pb-24 sm:px-6 lg:px-8 lg:pt-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-[19px] font-semibold tracking-[-0.015em] text-neutral-900">
          {title}
        </h1>
        <p className="mt-0.5 text-[12.5px] text-neutral-500">{description}</p>
      </div>
      {children ? (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      ) : null}
    </div>
  );
}

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-black/[0.07] bg-white ${className}`}
    >
      {children}
    </div>
  );
}

export function Delta({
  value,
  suffix = "%",
  showArrow = true,
  className = "",
}: {
  value: number;
  suffix?: string;
  showArrow?: boolean;
  className?: string;
}) {
  const up = value > 0;
  const neutral = value === 0;
  const color = neutral ? "text-neutral-500" : up ? UP : DOWN;

  return (
    <span
      className={`inline-flex items-center gap-0.5 font-mono text-[11.5px] font-medium tabular-nums ${color} ${className}`}
    >
      {neutral ? "" : up ? "+" : ""}
      {value.toFixed(2)}
      {suffix}
      {showArrow && !neutral ? (
        up ? (
          <ArrowUp className="size-3" strokeWidth={2.6} />
        ) : (
          <ArrowDown className="size-3" strokeWidth={2.6} />
        )
      ) : null}
    </span>
  );
}

export function Sparkline({
  data,
  positive = true,
  className = "h-8 w-24",
}: {
  data: number[];
  positive?: boolean;
  className?: string;
}) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 26 - ((value - min) / span) * 22;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  });
  const color = positive ? "#0e8a5f" : "#e5484d";

  return (
    <svg
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <polygon points={`0,30 ${points.join(" ")} 100,30`} fill={color} opacity="0.08" />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-lg border border-black/[0.07] bg-neutral-50 p-0.5 ${className}`}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`rounded-[6px] px-2.5 py-1 text-[11.5px] font-medium whitespace-nowrap transition-colors ${
            value === option.value
              ? "bg-white text-neutral-900 shadow-[0_1px_2px_rgba(0,0,0,0.07)]"
              : "text-neutral-500 hover:text-neutral-800"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-[11.5px] font-medium whitespace-nowrap transition-colors ${
        active
          ? "border-neutral-900 bg-neutral-900 text-white"
          : "border-black/[0.09] bg-white text-neutral-600 hover:border-black/20 hover:text-neutral-900"
      }`}
    >
      {children}
    </button>
  );
}

export function NoResults({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
      <span className="grid size-10 place-items-center rounded-full bg-neutral-100 text-neutral-400">
        <Search className="size-4" />
      </span>
      <p className="text-[13px] font-medium text-neutral-800">
        No results for “{query.trim()}”
      </p>
      <p className="max-w-[280px] text-[12px] text-neutral-500">
        Try a different name or symbol.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-1 rounded-lg border border-black/10 px-3 py-1.5 text-[12px] font-medium text-neutral-700 transition hover:bg-neutral-50"
      >
        Clear search
      </button>
    </div>
  );
}

export function LogoTile({
  src,
  tile,
  invert = false,
  fallback,
  size = "size-8",
  imgSize = "size-[18px]",
}: {
  src?: string;
  tile: string;
  invert?: boolean;
  fallback: string;
  size?: string;
  imgSize?: string;
}) {
  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-[9px] border ${tile} ${size}`}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          width={22}
          height={22}
          className={`${imgSize} object-contain ${invert ? "brightness-0 invert" : ""}`}
        />
      ) : (
        <span className="text-[9px] font-semibold text-neutral-500">
          {fallback.slice(0, 2)}
        </span>
      )}
    </span>
  );
}
