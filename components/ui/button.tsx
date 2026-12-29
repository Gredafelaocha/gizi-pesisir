import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Chunky button shared with Photobooth Pabiringa: ink outline and an ink shadow that presses in.
const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[14px] border-2 border-ink px-5 py-2 text-base font-extrabold text-ink shadow-[0_4px_0_var(--ink)] transition-[translate,rotate,box-shadow] duration-100 select-none hover:-translate-y-px hover:-rotate-1 active:translate-y-[3px] active:rotate-0 active:shadow-[0_1px_0_var(--ink)] disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-gold",
        outline: "bg-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Button({
  className,
  variant,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
