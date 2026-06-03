import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { AIToolsSection } from "@/components/home/AIToolsSection";
import { StudentHubSection } from "@/components/home/StudentHubSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { PricingSection } from "@/components/home/PricingSection";
import { FAQSection } from "@/components/home/FAQSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <AIToolsSection />
      <StudentHubSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />

      {/* CTA Section before footer */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/[0.05] via-transparent to-transparent" />
        <div className="container-custom relative z-10">
          <div className="glass rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light mb-4">
                Ready to transform your{" "}
                <span className="gradient-text">workflow</span>?
              </h2>
              <p className="text-lg text-light-400 max-w-2xl mx-auto mb-8">
                Join 2.5 million students and professionals who trust PDF Nova for their document needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/auth/signup"
                  className="px-8 py-4 rounded-xl gradient-bg text-white font-semibold text-lg btn-glow shadow-xl shadow-primary/30"
                >
                  Start Free — No Card Required
                </a>
                <a
                  href="/pricing"
                  className="px-8 py-4 rounded-xl glass border border-white/10 text-light font-semibold text-lg hover:bg-white/[0.06] transition-all"
                >
                  View Pricing
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
