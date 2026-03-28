"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span" | "p";
}

export function GlitchText({ text, className, as = "h1" }: GlitchTextProps) {
  const Component = motion[as as keyof typeof motion] as any;

  return (
    <Component
      className={cn("relative inline-block", className)}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <span className="relative z-10">{text}</span>
      <span
        className="absolute top-0 left-0 -z-10 text-secondary opacity-0 hover:opacity-70"
        style={{ clipPath: "inset(20% 0 40% 0)", transform: "translate(-2px, 1px)" }}
      >
        {text}
      </span>
      <span
        className="absolute top-0 left-0 -z-10 text-red-500 opacity-0 hover:opacity-70"
        style={{ clipPath: "inset(60% 0 10% 0)", transform: "translate(2px, -1px)" }}
      >
        {text}
      </span>
    </Component>
  );
}
