"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  Sparkles, Zap, Bot, Search, Wand2, Mail,
  CheckCircle, FileSearch, HelpCircle, Layers, Brain, GitBranch, ArrowRight
} from "lucide-react";

const aiTools = [
  { icon: Sparkles, name: "AI Study Notes", desc: "Generate comprehensive notes from any topic", color: "#7C3AED", slug: "ai-study-notes" },
  { icon: Zap, name: "AI Summarizer", desc: "Condense long documents into key points", color: "#4F46E5", slug: "ai-notes-summarizer" },
  { icon: Bot, name: "Assignment Assistant", desc: "Structure and improve your assignments", color: "#06B6D4", slug: "ai-assignment-assistant" },
  { icon: Search, name: "Research Assistant", desc: "AI-powered academic research companion", color: "#10B981", slug: "ai-research-assistant" },
  { icon: Wand2, name: "AI Resume Writer", desc: "Generate professional resume content", color: "#F59E0B", slug: "ai-resume-writer" },
  { icon: Mail, name: "Cover Letter Writer", desc: "Create tailored cover letters instantly", color: "#EC4899", slug: "ai-cover-letter" },
  { icon: CheckCircle, name: "Grammar Fixer", desc: "Fix grammar and improve writing quality", color: "#22C55E", slug: "ai-grammar-fixer" },
  { icon: FileSearch, name: "PDF Summarizer", desc: "Upload PDFs and get AI summaries", color: "#8B5CF6", slug: "ai-pdf-summarizer" },
  { icon: HelpCircle, name: "Question Generator", desc: "Create practice questions from material", color: "#3B82F6", slug: "ai-question-generator" },
  { icon: Layers, name: "Flashcard Generator", desc: "Auto-create study flashcards", color: "#A855F7", slug: "ai-flashcard-generator" },
  { icon: Brain, name: "Quiz Generator", desc: "Generate interactive quizzes", color: "#F43F5E", slug: "ai-quiz-generator" },
  { icon: GitBranch, name: "Mind Map Generator", desc: "Create visual mind maps with AI", color: "#06B6D4", slug: "ai-mind-map-generator" },
];

export function AIToolsSection() {
  return (
    <section className="section-padding relative overflow-hidden" id="ai-tools">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/[0.02] to-transparent" />

      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-secondary/10 text-secondary-300 border border-secondary/20 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              AI-POWERED TOOLS
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light mb-4">
              Study smarter with{" "}
              <span className="gradient-text">AI superpowers</span>
            </h2>
            <p className="text-lg text-light-400">
              12 AI-powered tools that transform how students learn, write, and prepare for exams.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {aiTools.map((tool, i) => (
            <ScrollReveal key={i} delay={i * 60}>
              <Link
                href={`/tools/ai/${tool.slug}`}
                className="glass glass-hover rounded-xl p-5 flex items-start gap-4 group cursor-pointer h-full"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${tool.color}15` }}
                >
                  <tool.icon className="w-5 h-5" style={{ color: tool.color }} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-light mb-1 group-hover:text-primary-200 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-light-500 leading-relaxed">{tool.desc}</p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={400}>
          <div className="text-center mt-10">
            <Link
              href="/tools?category=ai"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-secondary/20 text-sm font-semibold text-secondary-200 hover:bg-secondary/5 hover:border-secondary/40 transition-all group"
            >
              Explore All AI Tools
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
