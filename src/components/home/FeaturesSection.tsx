"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FileText, Sparkles, Zap, Shield, Globe, Cpu } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "60+ PDF Tools",
    description: "Convert, edit, merge, split, compress, and manage PDFs with the most comprehensive toolkit available.",
    color: "from-primary to-primary-600",
    iconBg: "bg-primary/10",
    iconColor: "text-primary-300",
  },
  {
    icon: Sparkles,
    title: "AI-Powered",
    description: "Generate study notes, summarize documents, create flashcards, and more with advanced AI technology.",
    color: "from-secondary to-secondary-600",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary-300",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Process files in seconds, not minutes. Our optimized pipeline delivers results faster than any competitor.",
    color: "from-accent to-accent-600",
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
  },
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "AES-256 encryption, automatic file deletion, and GDPR compliance. Your documents are always safe.",
    color: "from-success to-success-600",
    iconBg: "bg-success/10",
    iconColor: "text-success",
  },
  {
    icon: Globe,
    title: "Works Everywhere",
    description: "Fully responsive on mobile, tablet, and desktop. No software installation required — works in your browser.",
    color: "from-primary to-accent",
    iconBg: "bg-primary/10",
    iconColor: "text-primary-300",
  },
  {
    icon: Cpu,
    title: "Student-First Design",
    description: "Built specifically for students with CGPA calculators, citation generators, resume builders, and study planners.",
    color: "from-secondary to-primary",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary-300",
  },
];

export function FeaturesSection() {
  return (
    <section className="section-padding relative" id="features">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary-300 border border-primary/20 mb-4">
              WHY CHOOSE PDF NOVA
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light mb-4">
              Everything you need,{" "}
              <span className="gradient-text">nothing you don&apos;t</span>
            </h2>
            <p className="text-lg text-light-400">
              A complete document productivity suite designed for speed, simplicity, and student success.
            </p>
          </div>
        </ScrollReveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="glass glass-hover rounded-2xl p-7 h-full group cursor-pointer">
                <div className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-light mb-3 group-hover:text-primary-200 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-light-400 leading-relaxed text-[15px]">
                  {feature.description}
                </p>
                {/* Glow effect on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300`} />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
