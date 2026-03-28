import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({ className, hover = true, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "glass glass-border rounded-2xl p-6 transition-all duration-300",
        hover && "hover:scale-[1.02] hover:border-primary/30 hover:shadow-[0_0_30px_rgba(204,255,0,0.1)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
