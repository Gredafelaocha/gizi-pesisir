import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  /** Wider rail for browsing (recipes); narrower for focused tasks (calculator/detail). */
  width?: "content" | "wide";
  className?: string;
};

export function PageFrame({ children, width = "content", className }: Props) {
  return (
    <main
      className={cn(
        "mx-auto w-full px-[clamp(14px,4vw,40px)] pt-4 pb-10",
        width === "wide" ? "max-w-6xl" : "max-w-3xl lg:max-w-5xl",
        className,
      )}
    >
      {children}
    </main>
  );
}
