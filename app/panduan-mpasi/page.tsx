import { PageFrame } from "@/components/layout/page-frame";
import { RecipeGuide } from "@/components/recipes/recipe-guide";
import { ageGroups } from "@/lib/recipes/recipes";
import { strings } from "@/lib/strings";

export const metadata = {
  title: strings.recipesTitle,
};

export default function PanduanMpasiPage() {
  return (
    <PageFrame width="wide">
      <RecipeGuide ageGroups={ageGroups} />
    </PageFrame>
  );
}
