"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  Layers,
  LayoutTemplate,
  Bot,
  RefreshCw,
  Headphones,
} from "lucide-react";
import { BrutalistCard } from "@/components/ui/BrutalistCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";

const iconMap = {
  Rocket,
  Layers,
  LayoutTemplate,
  Bot,
  RefreshCw,
  Headphones,
};

const staggerDirections = [
  { initial: { y: 60 }, whileInView: { y: 0 } },
  { initial: { y: -60 }, whileInView: { y: 0 } },
  { initial: { x: 60 }, whileInView: { x: 0 } },
  { initial: { x: -60 }, whileInView: { x: 0 } },
  { initial: { y: 60, rotate: -2 }, whileInView: { y: 0, rotate: 0 } },
  { initial: { y: -60, rotate: 1 }, whileInView: { y: 0, rotate: 0 } },
];

export function Services() {
  return (
    <section id="services" className="section-padding relative grid-pattern">
      <div className="container-max">
        <div className="mb-16 md:mb-24">
          <span className="inline-block bg-primary text-black font-bold font-mono text-sm uppercase tracking-wider px-4 py-2 border-2 border-black mb-6">
            // SERVICES
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tighter leading-tight max-w-4xl">
            WHAT WE BUILD
          </h2>
          <p className="mt-6 text-lg text-white/50 font-mono max-w-2xl border-l-2 border-primary pl-4">
            From landing pages to full-stack SaaS products — if you can describe it, we can build it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            const direction = staggerDirections[index % staggerDirections.length];
            const isFeatured = index === 0;

            return (
              <motion.div
                key={service.title}
                initial={direction.initial}
                whileInView={direction.whileInView}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  delay: index * 0.08,
                }}
                className={`${isFeatured ? "md:col-span-2 lg:col-span-2" : ""}`}
              >
                <BrutalistCard
                  className={`h-full relative group ${
                    isFeatured ? "rotate-[-1deg]" : ""
                  }`}
                  variant="default"
                  rotate={isFeatured ? "left" : "none"}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-16 h-16 border-2 border-primary flex items-center justify-center bg-primary/10">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <span className="font-mono text-white/20 text-4xl font-bold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tight mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/50 font-mono text-sm leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-6 pt-4 border-t-2 border-white/10 flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Learn more</span>
                    <span className="text-lg">→</span>
                  </div>

                  {isFeatured && (
                    <div className="absolute -top-3 -right-3 bg-primary text-black font-bold font-mono text-xs px-3 py-1 border-2 border-black">
                      POPULAR
                    </div>
                  )}
                </BrutalistCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
