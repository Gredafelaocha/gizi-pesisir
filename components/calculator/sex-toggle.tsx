"use client";

import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Sex } from "@/lib/growth/growth-calculator";
import { strings } from "@/lib/strings";

export const toggleItemClass =
  "h-12 rounded-full border-2 border-ink bg-white px-3 text-base font-bold hover:bg-sand-2 data-[pressed]:bg-gold data-[pressed]:text-ink";

type Props = {
  value?: Sex;
  onChange: (sex: Sex) => void;
  error?: string;
  help: string;
};

export function SexToggle({ value, onChange, error, help }: Props) {
  return (
    <div className="grid gap-2">
      <Label id="sex-label">{strings.fieldSex}</Label>
      <ToggleGroup
        value={value ? [value] : []}
        onValueChange={(next) => {
          if (next[0]) onChange(next[0] as Sex);
        }}
        aria-labelledby="sex-label"
        className="grid w-full grid-cols-2 gap-2"
      >
        <ToggleGroupItem value="male" className={toggleItemClass}>
          {strings.sexMale}
        </ToggleGroupItem>
        <ToggleGroupItem value="female" className={toggleItemClass}>
          {strings.sexFemale}
        </ToggleGroupItem>
      </ToggleGroup>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <p className="text-xs text-muted-foreground">{help}</p>
    </div>
  );
}
