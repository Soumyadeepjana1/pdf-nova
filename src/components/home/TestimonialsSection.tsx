"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/mock-data";

export function TestimonialsSection() {
  return (
    <section className="section-padding relative overflow-hidden" id="testimonials">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary-300 border border-primary/20 mb-4">
              TESTIMONIALS
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light mb-4">
              Loved by{" "}
              <span className="gradient-text">2.5M+ students</span>
            </h2>
            <p className="text-lg text-light-400">
              See what students from top universities say about PDF Nova.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 100}>
              <div className="glass glass-hover rounded-2xl p-6 h-full flex flex-col">
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                <p className="text-light-300 text-[15px] leading-relaxed mb-6 flex-1">
                  &ldquo;{t.content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-sm font-bold text-white">
                    {t.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-light truncate">{t.name}</p>
                    <p className="text-xs text-light-500 truncate">{t.role} • {t.university}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
