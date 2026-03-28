"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export function TerminalWindow({ children, className, title = "vibe.dev" }: TerminalWindowProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        "relative border-hard-3 bg-black overflow-hidden",
        className
      )}
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b-2 border-white/10 bg-card">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-4 text-white/40 text-xs font-mono">{title}</span>
      </div>
      <div className="relative">
        {children}
        <div className="scanlines absolute inset-0 pointer-events-none" />
      </div>
    </motion.div>
  );
}
