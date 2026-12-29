import { AdultCalculator } from "@/components/calculator/adult-calculator";
import {
  CALCULATORS,
  CalculatorShell,
} from "@/components/calculator/calculator-picker";
import { PageFrame } from "@/components/layout/page-frame";
import { REF } from "@/lib/references";
import { strings } from "@/lib/strings";

export const metadata = {
  title: `${strings.navCalculator} ${CALCULATORS.dewasa.title}`,
};

export default function KalkulatorDewasaPage() {
  return (
    <PageFrame width="content">
      <CalculatorShell
        kind="dewasa"
        basis={[REF.whoObesityTrs, REF.whoObesity, REF.whoAsiaBmi, REF.akg2019]}
      >
        <AdultCalculator />
      </CalculatorShell>
    </PageFrame>
  );
}
