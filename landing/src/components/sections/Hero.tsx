"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Terminal, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { Typewriter } from "@/components/ui/Typewriter";
import { HERO, LOGOS } from "@/lib/constants";

const CODE_LINES = [
  "> init project --vibe",
  "> ai generate --fullstack",
  "> deploying to production...",
  "> ✓ shipped in 5 days",
  "> ✓ 2,000 users onboarded",
  "> ✓ revenue: $12,450/mo",
];

export function Hero() {
  const [typedHeadline, setTypedHeadline] = useState("");
  const [showSubheadline, setShowSubheadline] = useState(false);
  const [activeCodeLine, setActiveCodeLine] = useState(0);

  useEffect(() => {
    const headline = HERO.headline.replace(/\n/g, " ");
    let i = 0;
    const interval = setInterval(() => {
      if (i < headline.length) {
        setTypedHeadline(headline.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowSubheadline(true), 300);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCodeLine((prev) => (prev + 1) % CODE_LINES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 border-b-2 border-white/10">
      <div className="absolute inset-0 grid-pattern" />

      <div className="container-max relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="bg-primary text-black text-xs font-bold uppercase tracking-wider px-3 py-1 border-2 border-black hard-shadow">
              AI-Powered Development
            </span>
          </motion.div>

          <h1 className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 tracking-tight">
            <span className="text-primary">&gt;</span> {typedHeadline}
            <span className="w-3 md:w-4 h-8 md:h-12 bg-primary cursor-blink inline-block ml-1 align-middle" />
          </h1>

          {showSubheadline && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg md:text-xl text-white/50 font-mono mb-10 max-w-xl leading-relaxed border-l-2 border-primary pl-4"
            >
              {HERO.subheadline}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Button variant="primary" size="lg" className="btn-brutal">
              {HERO.ctaPrimary}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="secondary" size="lg" className="border-2">
              <Zap className="mr-2 w-4 h-4 text-primary" />
              {HERO.ctaSecondary}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-4"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 border-2 border-black bg-primary flex items-center justify-center text-xs font-bold font-mono text-black"
                  style={{ marginLeft: i === 0 ? 0 : -8 }}
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <div className="font-mono text-sm">
              <span className="text-primary font-bold">50+</span>
              <span className="text-white/50"> founders trust us</span>
            </div>
          </motion.div>
        </div>

        <div className="relative">
          <TerminalWindow className="max-w-lg mx-auto lg:ml-auto" title="vibe-terminal">
            <div className="p-6 font-mono text-sm min-h-[300px]">
              <div className="space-y-2">
                {CODE_LINES.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: i === activeCodeLine ? 1 : 0.3,
                    }}
                    className={cn(
                      "text-green-400",
                      i === activeCodeLine && "text-primary font-bold"
                    )}
                  >
                    {line}
                  </motion.div>
                ))}
                <div className="text-white/40 pt-2">
                  <span className="text-primary">$</span> _
                  <span className="cursor-blink w-2 h-4 bg-primary inline-block ml-1 align-middle" />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between text-xs text-white/40 font-mono">
                  <span>UTF-8</span>
                  <span className="text-primary">VIBE.CODE</span>
                  <span>v2.0.26</span>
                </div>
              </div>
            </div>
          </TerminalWindow>

          <motion.div
            initial={{ opacity: 0, rotate: 5 }}
            animate={{ opacity: 1, rotate: 5 }}
            transition={{ delay: 1 }}
            className="absolute -bottom-4 -right-4 md:-right-8 bg-primary text-black font-bold font-mono text-xs px-4 py-2 border-2 border-black hard-shadow stamp-rotate"
          >
            SHIP IN 5 DAYS
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-0 left-0 right-0 border-t-2 border-white/10 overflow-hidden"
      >
        <div className="flex animate-marquee whitespace-nowrap py-3">
          {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
            <span
              key={`${logo}-${i}`}
              className="inline-flex items-center px-8 text-white/30 font-mono text-sm uppercase tracking-widest"
            >
              [{logo}]
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

import { cn } from "@/lib/utils";
