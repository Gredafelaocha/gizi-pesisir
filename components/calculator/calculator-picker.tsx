import Link from "next/link";
import { Baby, PersonStanding, School } from "lucide-react";

import { BasisNote } from "@/components/references/reference-list";
import type { Reference } from "@/lib/references";
import { strings } from "@/lib/strings";
import { cn } from "@/lib/utils";

export type CalculatorKind = "balita" | "anak" | "dewasa";

export const CALCULATORS = {
  balita: {
    title: strings.calcBalitaTitle,
    range: strings.calcBalitaRange,
    detail: strings.calcBalitaDetail,
    icon: Baby,
  },
  anak: {
    title: strings.calcAnakTitle,
    range: strings.calcAnakRange,
    detail: strings.calcAnakDetail,
    icon: School,
  },
  dewasa: {
    title: strings.calcDewasaTitle,
    range: strings.calcDewasaRange,
    detail: strings.calcDewasaDetail,
    icon: PersonStanding,
  },
} as const;

/** Big cards on /kalkulator; a compact switcher (with `current`) on each calculator page. */
export function CalculatorPicker({ current }: { current?: CalculatorKind }) {
  const compact = current !== undefined;
  return (
    <nav aria-label="Pilih kalkulator">
      <ul
        className={cn(
          "grid gap-2",
          compact ? "grid-cols-3" : "gap-3 sm:grid-cols-3",
        )}
      >
        {(Object.keys(CALCULATORS) as CalculatorKind[]).map((kind) => {
          const { title, range, detail, icon: Icon } = CALCULATORS[kind];
          const active = kind === current;
          return (
            <li key={kind}>
              <Link
                href={`/kalkulator/${kind}`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-full flex-col border-2 border-ink",
                  compact
                    ? "min-h-14 items-center justify-center rounded-full px-2 py-2 text-center"
                    : "gap-1.5 rounded-[20px] p-[18px] transition-transform hover:-rotate-[0.6deg]",
                  active ? "bg-gold" : "bg-white hover:bg-sand-2",
                )}
              >
                {compact ? null : (
                  <Icon className="mb-1 size-6 text-primary" aria-hidden />
                )}
                <span
                  className={cn(
                    "font-display font-semibold leading-tight",
                    compact ? "text-sm" : "text-lg",
                  )}
                >
                  {title}
                </span>
                <span
                  className={cn(
                    "text-xs",
                    active ? "text-ink" : "text-muted-foreground",
                  )}
                >
                  {range}
                </span>
                {compact ? null : (
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {detail}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Shared page body for the three calculators: title, switcher, the calculator, its standards. */
export function CalculatorShell({
  kind,
  basis,
  children,
}: {
  kind: CalculatorKind;
  basis: Reference[];
  children: React.ReactNode;
}) {
  const { title, range, detail } = CALCULATORS[kind];
  return (
    <div className="grid gap-8">
      <header className="grid max-w-2xl gap-2">
        <h1 className="font-display text-3xl font-semibold leading-tight lg:text-4xl">
          {strings.navCalculator} {title}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
          {range} · {detail}
        </p>
      </header>
      <CalculatorPicker current={kind} />
      {children}
      <BasisNote refs={basis} />
    </div>
  );
}
