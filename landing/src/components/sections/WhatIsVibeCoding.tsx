"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { MessageCircle, Zap, Sparkles, Check } from "lucide-react";

const steps = [
  {
    num: 1,
    icon: MessageCircle,
    title: "You describe your vision",
    desc: "Tell us what you want to build in plain English.",
  },
  {
    num: 2,
    icon: Zap,
    title: "AI generates the code",
    desc: "We use cutting-edge AI to rapidly prototype your idea.",
  },
  {
    num: 3,
    icon: Sparkles,
    title: "Our experts refine & ship",
    desc: "Human expertise ensures quality, security, and scalability.",
  },
];

export function WhatIsVibeCoding() {
  return (
    <section className="section-padding relative">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-4">
              What Is Vibe Coding?
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-6">
              A New Way to Build Software
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-6">
              Vibe coding is AI-assisted development where you describe your intent
              in natural language and AI generates the code, guided by our expert
              developers who refine, review, and ship the final product.
            </p>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              You focus on the <span className="text-primary font-semibold">what</span> — we
              handle the <span className="text-primary font-semibold">how</span>. The
              result? 10x speed, lower cost, same quality.
            </p>

            <div className="flex gap-8">
              <div>
                <div className="text-3xl font-bold text-primary">10x</div>
                <div className="text-white/40 text-sm">Faster delivery</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">50%</div>
                <div className="text-white/40 text-sm">Lower cost</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-white/40 text-sm">You own the code</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card>
                  <div className="flex items-center gap-4">
                    <span className="text-5xl font-bold text-white/5">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">
                        {step.title}
                      </h3>
                      <p className="text-white/50 text-sm">{step.desc}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
