"use client";

import { useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Check, X, Crown } from "lucide-react";
import { pricingPlans } from "@/lib/mock-data";

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section className="section-padding relative" id="pricing">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-secondary/10 text-secondary-300 border border-secondary/20 mb-4">
              PRICING
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light mb-4">
              Simple, transparent{" "}
              <span className="gradient-text">pricing</span>
            </h2>
            <p className="text-lg text-light-400">
              Start free, upgrade when you need more. Special pricing for students.
            </p>
          </div>
        </ScrollReveal>

        {/* Toggle */}
        <ScrollReveal delay={100}>
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm font-medium transition-colors ${!isYearly ? "text-light" : "text-light-500"}`}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-14 h-7 rounded-full gradient-bg p-0.5 transition-all shadow-lg shadow-primary/20"
              aria-label="Toggle pricing period"
            >
              <div className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${isYearly ? "translate-x-7" : "translate-x-0"}`} />
            </button>
            <span className={`text-sm font-medium transition-colors ${isYearly ? "text-light" : "text-light-500"}`}>
              Yearly
              <span className="ml-1.5 px-2 py-0.5 rounded-full text-xs font-bold bg-success/10 text-success border border-success/20">-33%</span>
            </span>
          </div>
        </ScrollReveal>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {pricingPlans.map((plan, i) => (
            <ScrollReveal key={plan.id} delay={i * 80}>
              <div
                className={`glass rounded-2xl p-6 h-full flex flex-col relative transition-all duration-300 ${
                  plan.popular
                    ? "border-2 border-primary/40 shadow-neon-lg scale-[1.02] bg-primary/[0.03]"
                    : "border border-white/[0.08] hover:border-white/[0.15]"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      plan.popular
                        ? "gradient-bg text-white shadow-lg shadow-primary/30"
                        : "bg-accent/10 text-accent border border-accent/20"
                    }`}>
                      {plan.popular && <Crown className="w-3 h-3" />}
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="mb-6 pt-2">
                  <h3 className="text-lg font-bold text-light mb-1">{plan.name}</h3>
                  <p className="text-xs text-light-500">{plan.description}</p>
                </div>

                <div className="mb-6">
                  {plan.monthlyPrice === -1 ? (
                    <div className="text-3xl font-extrabold text-light">Custom</div>
                  ) : plan.monthlyPrice === 0 ? (
                    <div className="text-3xl font-extrabold text-light">Free</div>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-light">
                        ${isYearly ? (plan.yearlyPrice / 12).toFixed(2) : plan.monthlyPrice}
                      </span>
                      <span className="text-sm text-light-500">/month</span>
                    </div>
                  )}
                  {isYearly && plan.yearlyPrice > 0 && (
                    <p className="text-xs text-light-500 mt-1">
                      Billed ${plan.yearlyPrice}/year
                    </p>
                  )}
                </div>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      <span className="text-sm text-light-300">{f}</span>
                    </li>
                  ))}
                  {plan.limitations.map((l, j) => (
                    <li key={`l-${j}`} className="flex items-start gap-2.5">
                      <X className="w-4 h-4 text-light-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-light-600">{l}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.id === "enterprise" ? "/contact" : "/auth/signup"}
                  className={`w-full py-3 rounded-xl text-sm font-semibold text-center transition-all duration-300 ${
                    plan.popular
                      ? "gradient-bg text-white btn-glow shadow-lg shadow-primary/25"
                      : "glass border border-white/10 text-light hover:bg-white/[0.06] hover:border-white/20"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
