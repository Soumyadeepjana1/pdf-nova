"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqs } from "@/lib/mock-data";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding relative" id="faq">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20 mb-4">
              <HelpCircle className="w-3.5 h-3.5" />
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light mb-4">
              Frequently asked{" "}
              <span className="gradient-text">questions</span>
            </h2>
            <p className="text-lg text-light-400">
              Everything you need to know about PDF Nova. Can&apos;t find the answer?{" "}
              <a href="mailto:support@pdfnova.com" className="text-primary-300 hover:underline">Contact us</a>.
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 50}>
              <div className="glass rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
                  aria-expanded={openIndex === i}
                >
                  <span className="text-[15px] font-semibold text-light pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-light-500 shrink-0 transition-transform duration-300 ${
                      openIndex === i ? "rotate-180 text-primary-300" : ""
                    }`}
                  />
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{
                    maxHeight: openIndex === i ? "300px" : "0",
                    opacity: openIndex === i ? 1 : 0,
                  }}
                >
                  <p className="px-5 pb-5 text-sm text-light-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
