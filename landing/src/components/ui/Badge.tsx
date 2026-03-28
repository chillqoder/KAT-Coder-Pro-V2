import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
        variant === "accent"
          ? "bg-primary/10 text-primary border border-primary/20"
          : "bg-white/5 text-white/60 border border-white/10",
        className
      )}
    >
      {children}
    </span>
  );
}
