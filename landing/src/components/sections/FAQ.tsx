"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ } from "@/lib/constants";

export function FAQSection() {
  return (
    <section id="faq" className="section-padding relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions? We've Got Answers"
          subtitle="Everything you need to know about working with us."
        />

        <div className="max-w-3xl mx-auto">
          <Accordion items={FAQ} />
        </div>
      </div>
    </section>
  );
}
