import {
  CALCULATORS,
  CalculatorShell,
} from "@/components/calculator/calculator-picker";
import { CalculatorView } from "@/components/calculator/calculator-view";
import { PageFrame } from "@/components/layout/page-frame";
import { REF } from "@/lib/references";
import { strings } from "@/lib/strings";

export const metadata = {
  title: `${strings.navCalculator} ${CALCULATORS.balita.title}`,
};

export default function KalkulatorBalitaPage() {
  return (
    <PageFrame width="content">
      <CalculatorShell
        kind="balita"
        basis={[
          REF.whoGrowthStandards,
          REF.permenkes2020,
          REF.whoFlags,
          REF.akg2019,
        ]}
      >
        <CalculatorView kind="balita" />
      </CalculatorShell>
    </PageFrame>
  );
}
