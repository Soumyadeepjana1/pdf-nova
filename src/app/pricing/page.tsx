"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X, Crown, HelpCircle, ChevronDown, Sparkles } from "lucide-react";
import { pricingPlans, faqs } from "@/lib/mock-data";
import { FloatingShapes } from "@/components/ui/FloatingShapes";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const comparisonFeatures = [
  { name: "PDF Conversions/day", free: "5", student: "50", pro: "Unlimited", team: "Unlimited", enterprise: "Unlimited" },
  { name: "AI Generations/day", free: "3", student: "25", pro: "100", team: "500", enterprise: "Unlimited" },
  { name: "Cloud Storage", free: "500MB", student: "5GB", pro: "25GB", team: "100GB", enterprise: "Unlimited" },
  { name: "Max File Size", free: "10MB", student: "50MB", pro: "200MB", team: "500MB", enterprise: "Unlimited" },
  { name: "PDF Tools", free: "Basic", student: "All", pro: "All", team: "All", enterprise: "All" },
  { name: "AI Tools", free: "Limited", student: "All", pro: "All", team: "All", enterprise: "All" },
  { name: "Student Tools", free: "2", student: "All", pro: "All", team: "All", enterprise: "All" },
  { name: "Batch Processing", free: "✗", student: "✗", pro: "✓", team: "✓", enterprise: "✓" },
  { name: "OCR", free: "✗", student: "✓", pro: "✓", team: "✓", enterprise: "✓" },
  { name: "Team Workspace", free: "✗", student: "✗", pro: "✗", team: "✓", enterprise: "✓" },
  { name: "API Access", free: "✗", student: "✗", pro: "✗", team: "✓", enterprise: "✓" },
  { name: "Custom Branding", free: "✗", student: "✗", pro: "✗", team: "✓", enterprise: "✓" },
  { name: "Priority Support", free: "✗", student: "Email", pro: "Priority", team: "Dedicated", enterprise: "24/7" },
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const priceFaqs = faqs.filter((_, i) => [1, 6, 9].includes(i));

  return (
    <div className="min-h-screen pt-24 pb-16">
      <FloatingShapes />
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-secondary/10 text-secondary-300 border border-secondary/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" /> PRICING
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-light mb-4">
            Plans for every <span className="gradient-text">student & team</span>
          </h1>
          <p className="text-lg text-light-400">Start free, upgrade when you need more. Cancel anytime.</p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium ${!isYearly ? "text-light" : "text-light-500"}`}>Monthly</span>
          <button onClick={() => setIsYearly(!isYearly)} className="relative w-14 h-7 rounded-full gradient-bg p-0.5 shadow-lg shadow-primary/20" aria-label="Toggle billing period">
            <div className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${isYearly ? "translate-x-7" : ""}`} />
          </button>
          <span className={`text-sm font-medium ${isYearly ? "text-light" : "text-light-500"}`}>
            Yearly <span className="ml-1.5 px-2 py-0.5 rounded-full text-xs font-bold bg-success/10 text-success border border-success/20">Save 33%</span>
          </span>
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-20">
          {pricingPlans.map((plan, i) => (
            <ScrollReveal key={plan.id} delay={i * 80}>
              <div className={`glass rounded-2xl p-6 h-full flex flex-col relative ${
                plan.popular ? "border-2 border-primary/40 shadow-neon-lg scale-[1.02] bg-primary/[0.03]" : "border border-white/[0.08]"
              }`}>
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      plan.popular ? "gradient-bg text-white shadow-lg shadow-primary/30" : "bg-accent/10 text-accent border border-accent/20"
                    }`}>
                      {plan.popular && <Crown className="w-3 h-3" />}{plan.badge}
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
                    <>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-extrabold text-light">${isYearly ? (plan.yearlyPrice / 12).toFixed(2) : plan.monthlyPrice}</span>
                        <span className="text-sm text-light-500">/mo</span>
                      </div>
                      {isYearly && plan.yearlyPrice > 0 && <p className="text-xs text-light-500 mt-1">Billed ${plan.yearlyPrice}/year</p>}
                    </>
                  )}
                </div>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5"><Check className="w-4 h-4 text-success shrink-0 mt-0.5" /><span className="text-sm text-light-300">{f}</span></li>
                  ))}
                  {plan.limitations.map((l, j) => (
                    <li key={`l-${j}`} className="flex items-start gap-2.5"><X className="w-4 h-4 text-light-600 shrink-0 mt-0.5" /><span className="text-sm text-light-600">{l}</span></li>
                  ))}
                </ul>
                <Link href={plan.id === "enterprise" ? "/contact" : "/auth/signup"} className={`w-full py-3 rounded-xl text-sm font-semibold text-center transition-all ${
                  plan.popular ? "gradient-bg text-white btn-glow shadow-lg shadow-primary/25" : "glass border border-white/10 text-light hover:bg-white/[0.06]"
                }`}>{plan.cta}</Link>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Comparison Table */}
        <ScrollReveal>
          <h2 className="text-2xl font-bold text-light text-center mb-8">Feature Comparison</h2>
          <div className="glass rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="text-left p-4 text-sm font-semibold text-light-300">Feature</th>
                  {["Free", "Student", "Pro", "Team", "Enterprise"].map((plan) => (
                    <th key={plan} className="p-4 text-sm font-semibold text-light text-center">{plan}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, i) => (
                  <tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.01]">
                    <td className="p-4 text-sm text-light-400">{feature.name}</td>
                    {["free", "student", "pro", "team", "enterprise"].map((plan) => {
                      const val = feature[plan as keyof typeof feature];
                      return (
                        <td key={plan} className="p-4 text-sm text-center">
                          {val === "✓" ? <Check className="w-4 h-4 text-success mx-auto" /> :
                           val === "✗" ? <X className="w-4 h-4 text-light-600 mx-auto" /> :
                           <span className="text-light-300">{val}</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* FAQ */}
        <ScrollReveal>
          <div className="max-w-3xl mx-auto mt-20">
            <h2 className="text-2xl font-bold text-light text-center mb-8 flex items-center justify-center gap-2">
              <HelpCircle className="w-6 h-6 text-light-400" /> Pricing FAQ
            </h2>
            <div className="space-y-3">
              {priceFaqs.map((faq, i) => (
                <div key={i} className="glass rounded-xl">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                    <span className="text-sm font-semibold text-light pr-4">{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-light-500 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180 text-primary-300" : ""}`} />
                  </button>
                  <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: openFaq === i ? "200px" : "0", opacity: openFaq === i ? 1 : 0 }}>
                    <p className="px-5 pb-5 text-sm text-light-400">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
