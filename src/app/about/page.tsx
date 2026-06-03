import Link from "next/link";
import { Zap, Users, Globe, Award, Target, Heart, ArrowRight, Sparkles, Shield } from "lucide-react";
import { FloatingShapes } from "@/components/ui/FloatingShapes";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const team = [
  { name: "Alex Rivera", role: "CEO & Founder", avatar: "AR", bio: "Former Google engineer with a passion for education technology." },
  { name: "Sarah Chen", role: "CTO", avatar: "SC", bio: "AI researcher and full-stack developer with 15+ years experience." },
  { name: "Priya Patel", role: "Head of Design", avatar: "PP", bio: "Award-winning designer previously at Stripe and Notion." },
  { name: "James Kim", role: "Head of AI", avatar: "JK", bio: "PhD in NLP, previously led ML teams at OpenAI." },
  { name: "Maria Garcia", role: "VP Engineering", avatar: "MG", bio: "Built scalable systems serving 100M+ users at AWS." },
  { name: "David Okafor", role: "Head of Growth", avatar: "DO", bio: "Growth expert who scaled 3 startups from 0 to 10M users." },
];

const values = [
  { icon: Zap, title: "Speed First", desc: "Every feature is optimized for the fastest possible experience." },
  { icon: Shield, title: "Privacy Focused", desc: "Your documents are encrypted and auto-deleted. We never share data." },
  { icon: Heart, title: "Student-Centric", desc: "Every decision starts with one question: does this help students?" },
  { icon: Globe, title: "Accessible to All", desc: "Free tier ensures everyone has access to essential tools." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <FloatingShapes />
      <div className="container-custom relative z-10">
        {/* Hero */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary-300 border border-primary/20 mb-4">
              <Sparkles className="w-3.5 h-3.5" /> ABOUT PDF NOVA
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-light mb-6">
              Building the future of{" "}
              <span className="gradient-text">document productivity</span>
            </h1>
            <p className="text-lg text-light-400 leading-relaxed">
              PDF Nova was born from a simple idea: students deserve better tools. We&apos;re on a mission to make document management fast, beautiful, and AI-powered — accessible to every student worldwide.
            </p>
          </div>
        </ScrollReveal>

        {/* Stats */}
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {[
              { value: 2500000, suffix: "+", label: "Active Users" },
              { value: 150, suffix: "+", label: "Countries" },
              { value: 50000000, suffix: "+", label: "Documents Processed" },
              { value: 99, suffix: "%", label: "Uptime" },
            ].map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-6 text-center">
                <div className="text-3xl font-extrabold gradient-text mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-light-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Story */}
        <ScrollReveal>
          <div className="glass rounded-3xl p-10 md:p-16 mb-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
            <div className="relative z-10 max-w-3xl">
              <h2 className="text-3xl font-bold text-light mb-6 flex items-center gap-3">
                <Target className="w-8 h-8 text-primary-300" />
                Our Story
              </h2>
              <div className="space-y-4 text-light-300 leading-relaxed">
                <p>In 2023, our founder Alex Rivera was a graduate student struggling with dozens of PDFs, assignments, and research papers. The existing tools were either too expensive, too slow, or too complicated.</p>
                <p>He built the first version of PDF Nova in his dorm room — a simple PDF converter that worked instantly in the browser. Within months, thousands of students were using it daily.</p>
                <p>Today, PDF Nova serves over 2.5 million users across 150+ countries. We&apos;ve grown from a simple converter to a comprehensive AI-powered document platform with 60+ tools, but our mission remains the same: make document productivity accessible to every student.</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Values */}
        <ScrollReveal>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-light mb-3">Our Values</h2>
            <p className="text-light-400">The principles that guide everything we build.</p>
          </div>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {values.map((v, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="glass glass-hover rounded-xl p-6 text-center h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary-300" />
                </div>
                <h3 className="text-lg font-bold text-light mb-2">{v.title}</h3>
                <p className="text-sm text-light-400">{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Team */}
        <ScrollReveal>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-light mb-3 flex items-center justify-center gap-2">
              <Users className="w-7 h-7 text-light-400" /> Meet the Team
            </h2>
            <p className="text-light-400">The brilliant minds behind PDF Nova.</p>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {team.map((person, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="glass glass-hover rounded-xl p-6 text-center">
                <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center text-xl font-bold text-white mx-auto mb-4">
                  {person.avatar}
                </div>
                <h3 className="font-semibold text-light mb-1">{person.name}</h3>
                <p className="text-xs text-primary-300 font-medium mb-3">{person.role}</p>
                <p className="text-sm text-light-500">{person.bio}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Awards */}
        <ScrollReveal>
          <div className="glass rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
            <div className="relative z-10">
              <Award className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-light mb-3">Recognized Excellence</h2>
              <p className="text-light-400 max-w-xl mx-auto mb-8">
                Trusted by students at top universities including MIT, Stanford, IIT, Oxford, and hundreds more.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-6 text-light-500 text-sm font-medium">
                {["Product Hunt #1", "G2 Leader 2025", "TechCrunch Featured", "4.9★ Rating"].map((award, i) => (
                  <span key={i} className="glass rounded-full px-5 py-2 border border-white/[0.08]">{award}</span>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/auth/signup" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-bg text-white font-semibold text-lg btn-glow shadow-xl shadow-primary/30">
                  Join PDF Nova Today <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
