import { CalculatorPicker } from "@/components/calculator/calculator-picker";
import { PageFrame } from "@/components/layout/page-frame";
import { strings } from "@/lib/strings";

export const metadata = {
  title: strings.calculatorTitle,
};

export default function KalkulatorPage() {
  return (
    <PageFrame width="content">
      <div className="grid gap-8">
        <header className="grid max-w-2xl gap-2">
          <h1 className="font-display text-3xl font-semibold leading-tight lg:text-4xl">
            {strings.calculatorTitle}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
            {strings.calculatorSubtitle}
          </p>
        </header>
        <CalculatorPicker />
      </div>
    </PageFrame>
  );
}
