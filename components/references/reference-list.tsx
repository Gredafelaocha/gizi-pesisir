import Link from "next/link";

import type { Reference } from "@/lib/references";
import { strings } from "@/lib/strings";

/** One APA entry; *asterisks* in the citation mark italics. */
export function Citation({ reference }: { reference: Reference }) {
  return (
    <>
      {reference.citation
        .split("*")
        .map((part, i) => (i % 2 ? <i key={i}>{part}</i> : part))}{" "}
      <a
        href={reference.url}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all text-primary underline underline-offset-2 hover:text-foreground"
      >
        {reference.url}
      </a>
    </>
  );
}

/** "Dasar perhitungan" box: the standards a calculator uses. */
export function BasisNote({ refs }: { refs: Reference[] }) {
  return (
    <section aria-labelledby="basis-heading" className="box p-4">
      <h2 id="basis-heading" className="font-display text-base font-semibold">
        {strings.basisTitle}
      </h2>
      <ul className="mt-2 grid gap-2 text-sm leading-relaxed">
        {refs.map((ref) => (
          <li key={ref.url} className="pl-6 -indent-6">
            <Citation reference={ref} />
          </li>
        ))}
      </ul>
      <Link
        href="/daftar-pustaka"
        className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-2 hover:text-foreground"
      >
        {strings.basisMore}
      </Link>
    </section>
  );
}
