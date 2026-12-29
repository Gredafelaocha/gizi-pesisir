import {
  CALCULATORS,
  CalculatorShell,
} from "@/components/calculator/calculator-picker";
import { CalculatorView } from "@/components/calculator/calculator-view";
import { PageFrame } from "@/components/layout/page-frame";
import { REF } from "@/lib/references";
import { strings } from "@/lib/strings";

export const metadata = {
  title: `${strings.navCalculator} ${CALCULATORS.anak.title}`,
};

export default function KalkulatorAnakPage() {
  return (
    <PageFrame width="content">
      <CalculatorShell
        kind="anak"
        basis={[
          REF.deOnis2007,
          REF.whoBmiSchoolAge,
          REF.permenkes2020,
          REF.riskesdas,
          REF.akg2019,
          REF.whoFlags,
        ]}
      >
        <CalculatorView kind="anak" />
      </CalculatorShell>
    </PageFrame>
  );
}
