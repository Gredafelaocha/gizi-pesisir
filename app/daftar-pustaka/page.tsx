import { PageFrame } from "@/components/layout/page-frame";
import { Citation } from "@/components/references/reference-list";
import { bibliography } from "@/lib/references";
import { strings } from "@/lib/strings";

export const metadata = {
  title: strings.referencesTitle,
};

export default function DaftarPustakaPage() {
  return (
    <PageFrame width="content">
      <div className="grid gap-8">
        <header className="grid max-w-2xl gap-2">
          <h1 className="font-display text-3xl font-semibold leading-tight lg:text-4xl">
            {strings.referencesTitle}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
            {strings.referencesIntro}
          </p>
        </header>
        <ul className="grid max-w-3xl gap-4">
          {bibliography.map((ref) => (
            <li
              key={ref.url}
              className="pl-8 -indent-8 text-sm leading-relaxed lg:text-base"
            >
              <Citation reference={ref} />
            </li>
          ))}
        </ul>
      </div>
    </PageFrame>
  );
}
