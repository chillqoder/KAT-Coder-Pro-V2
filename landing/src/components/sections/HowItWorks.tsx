"use client";

import { motion } from "framer-motion";
import { MessageCircle, Zap, Sparkles, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS } from "@/lib/constants";

const iconMap = {
  MessageCircle,
  Zap,
  Sparkles,
  Rocket,
};

export function HowItWorks() {
  return (
    <section id="process" className="section-padding relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="How It Works"
          title="Your Idea, Live in Days"
          subtitle="Four simple steps from conversation to shipped product."
        />

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2" />

          <div className="grid md:grid-cols-4 gap-8">
            {PROCESS.map((step, index) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative"
                >
                  <div className="glass glass-border rounded-2xl p-8 h-full">
                    <span className="absolute -top-4 -left-2 text-8xl font-bold text-white/5 select-none">
                      {step.step}
                    </span>

                    <div className="relative z-10">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>

                      <h3 className="text-xl font-bold text-white mb-3">
                        {step.title}
                      </h3>
                      <p className="text-white/50 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
