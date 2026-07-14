import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "violet";
};

export function Badge({
  children,
  className,
  variant = "default",
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase",
        variant === "default" && "border border-slate-700 bg-slate-800/60 text-slate-300",
        variant === "violet" &&
          "border border-violet-500/30 bg-violet-500/10 text-violet-300",
        className,
      )}
    >
      {children}
    </span>
  );
}
