"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import {
  CALENDAR_BASE,
  calendarEvents,
  type EventCategory,
} from "@/lib/market-data";
import {
  FilterChip,
  LogoTile,
  Panel,
  Section,
  SectionHeading,
} from "@/components/ui";

type Filter = "All" | EventCategory;

const categoryStyles: Record<EventCategory, string> = {
  Earnings: "border-sky-100 bg-sky-50 text-sky-700",
  Economics: "border-violet-100 bg-violet-50 text-violet-700",
  Dividends: "border-emerald-100 bg-emerald-50 text-emerald-700",
};

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function addDays(date: Date, amount: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function isoDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

const monthShort = new Intl.DateTimeFormat("en-US", { month: "short" });

export default function CalendarSection({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  const [offset, setOffset] = useState(0);
  const [filter, setFilter] = useState<Filter>("All");
  const [added, setAdded] = useState<string[]>([]);
  const [today] = useState(() => isoDate(new Date()));

  const counts = useMemo(
    () => ({
      All: calendarEvents.length,
      Earnings: calendarEvents.filter((event) => event.category === "Earnings")
        .length,
      Economics: calendarEvents.filter(
        (event) => event.category === "Economics",
      ).length,
      Dividends: calendarEvents.filter(
        (event) => event.category === "Dividends",
      ).length,
    }),
    [],
  );

  const week = useMemo(() => {
    const start = addDays(CALENDAR_BASE, offset * 7);
    const term = query.trim().toLowerCase();

    const days = Array.from({ length: 5 }, (_, index) => {
      const date = addDays(start, index);
      const events = calendarEvents.filter(
        (event) =>
          event.day === index &&
          (filter === "All" || event.category === filter) &&
          (!term ||
            `${event.title} ${event.subtitle} ${event.country} ${event.category}`
              .toLowerCase()
              .includes(term)),
      );
      return { date, iso: isoDate(date), events };
    }).filter((day) => day.events.length > 0);

    return { start, end: addDays(start, 4), days };
  }, [offset, filter, query]);

  function toggleAdded(id: string) {
    setAdded((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  const totalEvents = week.days.reduce((sum, day) => sum + day.events.length, 0);

  return (
    <Section>
      <SectionHeading
        title="Calendar"
        description="Earnings, economic data and dividends for the week."
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous week"
            onClick={() => setOffset((value) => value - 1)}
            className="grid size-8 place-items-center rounded-lg border border-black/[0.09] bg-white text-neutral-600 transition hover:border-black/20 hover:text-neutral-900"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="min-w-[152px] rounded-lg border border-black/[0.07] bg-neutral-50 px-3 py-1.5 text-center font-mono text-[11.5px] text-neutral-700">
            {monthShort.format(week.start)} {week.start.getDate()} –{" "}
            {monthShort.format(week.end)} {week.end.getDate()},{" "}
            {week.end.getFullYear()}
          </span>
          <button
            type="button"
            aria-label="Next week"
            onClick={() => setOffset((value) => value + 1)}
            className="grid size-8 place-items-center rounded-lg border border-black/[0.09] bg-white text-neutral-600 transition hover:border-black/20 hover:text-neutral-900"
          >
            <ChevronRight className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setOffset(0)}
            className="rounded-lg border border-black/[0.09] bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-neutral-700 transition hover:border-black/20 hover:text-neutral-900"
          >
            This week
          </button>
        </div>
      </SectionHeading>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {(["All", "Earnings", "Economics", "Dividends"] as Filter[]).map(
          (option) => (
            <FilterChip
              key={option}
              active={filter === option}
              onClick={() => setFilter(option)}
            >
              {option} <span className="opacity-50">{counts[option]}</span>
            </FilterChip>
          ),
        )}
      </div>

      <Panel className="mt-3 overflow-hidden">
        {week.days.length > 0 ? (
          <div className="divide-y divide-black/[0.06]">
            {week.days.map((day) => (
              <div
                key={day.iso}
                className="grid grid-cols-1 sm:grid-cols-[92px_minmax(0,1fr)]"
              >
                <div className="flex items-center gap-2 border-b border-black/[0.04] bg-neutral-50/50 px-4 py-2.5 sm:flex-col sm:items-start sm:justify-start sm:border-b-0 sm:border-r sm:px-4 sm:py-3">
                  <p className="text-[10px] font-medium tracking-wide text-neutral-400 uppercase">
                    {weekdays[day.date.getDay()]}
                  </p>
                  <p className="text-[15px] leading-5 font-semibold text-neutral-900">
                    {day.date.getDate()}
                  </p>
                  {today === day.iso ? (
                    <span className="rounded-full bg-[#0e8a5f]/10 px-1.5 py-0.5 text-[9px] font-medium text-[#0e8a5f] sm:mt-1">
                      Today
                    </span>
                  ) : null}
                </div>

                <div className="min-w-0 divide-y divide-black/[0.04] px-3 sm:px-4">
                  {day.events.map((event) => {
                    const isAdded = added.includes(event.id);
                    return (
                      <div
                        key={event.id}
                        className="flex items-center gap-2.5 py-2.5 sm:gap-3"
                      >
                        <span className="w-10 shrink-0 font-mono text-[10.5px] text-neutral-500">
                          {event.time}
                        </span>

                        <span
                          className="hidden w-6 shrink-0 items-center gap-0.5 sm:flex"
                          title={`Importance ${event.importance} of 3`}
                        >
                          {[1, 2, 3].map((level) => (
                            <span
                              key={level}
                              className={`size-1 rounded-full ${
                                level <= event.importance
                                  ? "bg-amber-500"
                                  : "bg-neutral-200"
                              }`}
                            />
                          ))}
                        </span>

                        {event.category === "Earnings" ? (
                          <LogoTile
                            src={event.logo}
                            tile={
                              event.tile ?? "bg-neutral-100 border-black/[0.06]"
                            }
                            invert={event.invert}
                            fallback={event.title}
                            size="size-7"
                            imgSize="size-4"
                          />
                        ) : (
                          <span className="w-7 shrink-0 rounded border border-black/[0.06] bg-neutral-50 py-0.5 text-center font-mono text-[9px] text-neutral-500">
                            {event.country}
                          </span>
                        )}

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12.5px] font-medium text-neutral-900">
                            {event.title}
                          </p>
                          <p className="truncate text-[11px] text-neutral-500">
                            {event.subtitle}
                          </p>
                        </div>

                        <div className="hidden text-right sm:block">
                          {event.actual ? (
                            <p className="font-mono text-[11px] text-neutral-900">
                              Act {event.actual}
                            </p>
                          ) : event.forecast ? (
                            <p className="font-mono text-[11px] text-neutral-500">
                              Est {event.forecast}
                            </p>
                          ) : null}
                          {event.previous ? (
                            <p className="font-mono text-[9.5px] text-neutral-400">
                              Prev {event.previous}
                            </p>
                          ) : null}
                        </div>

                        <span
                          className={`hidden rounded-md border px-1.5 py-0.5 text-[9.5px] font-medium md:inline ${categoryStyles[event.category]}`}
                        >
                          {event.category}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleAdded(event.id)}
                          aria-label={
                            isAdded
                              ? `Remove ${event.title} from calendar`
                              : `Add ${event.title} to calendar`
                          }
                          className={`grid size-7 shrink-0 place-items-center rounded-md border transition ${
                            isAdded
                              ? "border-[#0e8a5f]/25 bg-[#0e8a5f]/[0.07] text-[#0e8a5f]"
                              : "border-transparent text-neutral-400 hover:border-black/10 hover:bg-neutral-50 hover:text-neutral-700"
                          }`}
                        >
                          {isAdded ? (
                            <Check className="size-3.5" strokeWidth={2.2} />
                          ) : (
                            <Plus className="size-3.5" strokeWidth={2} />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
            <span className="grid size-10 place-items-center rounded-full bg-neutral-100 text-neutral-400">
              <CalendarDays className="size-4" />
            </span>
            <p className="text-[13px] font-medium text-neutral-800">
              No events match your filters
            </p>
            <p className="max-w-[280px] text-[12px] text-neutral-500">
              Try another category or a different week.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("All");
                onClear();
              }}
              className="mt-1 rounded-lg border border-black/10 px-3 py-1.5 text-[12px] font-medium text-neutral-700 transition hover:bg-neutral-50"
            >
              Reset filters
            </button>
          </div>
        )}
      </Panel>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[10.5px] text-neutral-400">
        <span>Times shown in ET · {totalEvents} events this week</span>
        <span>{added.length} added to your calendar</span>
      </div>
    </Section>
  );
}
