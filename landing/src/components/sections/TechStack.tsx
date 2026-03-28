"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TECH_STACK } from "@/lib/constants";

export function TechStack() {
  const categories = Object.entries(TECH_STACK);

  return (
    <section className="section-padding relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Modern Tools, Bulletproof Code"
          subtitle="We use the best tools for the job — battle-tested, scalable, and future-proof."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map(([category, tools], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <div className="glass glass-border rounded-2xl p-6 h-full">
                <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      className="text-white/60 hover:text-primary transition-colors cursor-default"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
