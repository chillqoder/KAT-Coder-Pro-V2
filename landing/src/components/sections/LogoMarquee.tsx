"use client";

import { motion } from "framer-motion";
import { LOGOS } from "@/lib/constants";

export function LogoMarquee() {
  return (
    <section className="py-12 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-6">
        <p className="text-center text-white/30 text-sm uppercase tracking-widest">
          Powered by modern tools
        </p>
      </div>

      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <div
              key={`${logo}-${i}`}
              className="inline-flex items-center px-8 text-white/30 hover:text-white/80 transition-colors duration-300 text-lg font-semibold"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-4">
        <div className="flex animate-marquee-reverse whitespace-nowrap">
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <div
              key={`${logo}-${i}-r`}
              className="inline-flex items-center px-8 text-white/30 hover:text-white/80 transition-colors duration-300 text-lg font-semibold"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
