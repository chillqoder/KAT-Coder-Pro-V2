"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRICING } from "@/lib/constants";

export function Pricing() {
  return (
    <section id="pricing" className="section-padding relative grid-pattern">
      <div className="container-max">
        <div className="mb-16 md:mb-24">
          <span className="inline-block bg-primary text-black font-bold font-mono text-sm uppercase tracking-wider px-4 py-2 border-2 border-black mb-6">
            // PRICING
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tighter leading-tight max-w-4xl">
            SIMPLE. TRANSPARENT.
          </h2>
          <p className="mt-6 text-lg text-white/50 font-mono max-w-2xl border-l-2 border-primary pl-4">
            No hidden fees. No surprises. Just fast, quality development.
          </p>
        </div>

        <div className="max-w-5xl mx-auto border-2 border-white/10">
          {PRICING.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative group ${
                index !== PRICING.length - 1 ? "border-b-2 border-white/10" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-primary text-black font-bold font-mono text-xs uppercase px-4 py-1 border-2 border-black hard-shadow">
                    ★ MOST POPULAR
                  </span>
                </div>
              )}

              <div
                className={`grid md:grid-cols-12 gap-6 p-8 md:p-10 transition-all duration-200 ${
                  plan.popular
                    ? "bg-primary/5 border-l-4 border-l-primary"
                    : "hover:bg-white/[0.02]"
                }`}
              >
                <div className="md:col-span-3">
                  <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-white/40 font-mono text-sm">
                    {plan.description.split(":")[1] || plan.description}
                  </p>
                </div>

                <div className="md:col-span-3 flex items-center">
                  {plan.price === 0 ? (
                    <span className="text-5xl md:text-6xl font-bold font-mono text-primary">
                      CUSTOM
                    </span>
                  ) : (
                    <div>
                      <span className="text-5xl md:text-6xl font-bold font-mono text-primary">
                        ${plan.price.toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>

                <div className="md:col-span-4">
                  <ul className="space-y-2">
                    {plan.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 font-mono text-sm text-white/60"
                      >
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                    {plan.features.length > 4 && (
                      <li className="font-mono text-sm text-white/40">
                        +{plan.features.length - 4} more features
                      </li>
                    )}
                  </ul>
                </div>

                <div className="md:col-span-2 flex items-center">
                  <Button
                    variant={plan.popular ? "primary" : "secondary"}
                    className={`w-full ${
                      plan.popular ? "btn-brutal" : "border-2"
                    }`}
                    size={plan.popular ? "lg" : "md"}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="font-mono text-white/40">
            NOT SURE?{" "}
            <a
              href="#contact"
              className="text-primary font-bold hover:underline"
            >
              BOOK A FREE CALL →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
