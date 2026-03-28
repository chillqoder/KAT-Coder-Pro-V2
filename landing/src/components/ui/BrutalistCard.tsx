"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface BrutalistCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "accent" | "primary";
  rotate?: "left" | "right" | "none";
  hover?: boolean;
}

const BrutalistCard = forwardRef<HTMLDivElement, BrutalistCardProps>(
  ({ className, variant = "default", rotate = "none", hover = true, children, ...props }, ref) => {
    const baseStyles = cn(
      "bg-card border-hard-3 p-6 transition-all duration-150",
      hover && "hard-shadow-hover cursor-pointer",
      variant === "accent" && "bg-primary/10 border-primary",
      variant === "primary" && "bg-primary text-black border-black",
      rotate === "left" && "stamp-rotate",
      rotate === "right" && "stamp-rotate-reverse",
      className
    );

    return (
      <div ref={ref} className={baseStyles} {...props}>
        {children}
      </div>
    );
  }
);
BrutalistCard.displayName = "BrutalistCard";

export { BrutalistCard };
