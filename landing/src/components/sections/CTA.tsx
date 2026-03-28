"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CTA() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-primary/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container-max relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeading
            eyebrow="Let's Build"
            title="Ready to Ship Your Next Big Idea?"
            subtitle="Book a free 30-minute discovery call. No commitment, no BS."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button variant="primary" size="lg">
              Book Your Free Call
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="secondary" size="lg">
              <Mail className="mr-2 w-4 h-4" />
              hello@vibe.dev
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
