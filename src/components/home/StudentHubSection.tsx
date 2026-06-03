"use client";

import { useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  GraduationCap, UserCheck, ClipboardList, FileCheck, FileBarChart,
  NotebookPen, Quote, BookOpen, Calculator, Percent,
  CalendarCheck, ArrowLeftRight, Calendar, Timer, LayoutGrid, ArrowRight
} from "lucide-react";

const tabs = [
  { id: "academic", label: "Academic" },
  { id: "career", label: "Career" },
  { id: "calculators", label: "Calculators" },
];

const studentTools = {
  academic: [
    { icon: FileCheck, name: "Assignment Formatter", desc: "Format to university standards", slug: "assignment-formatter", color: "#06B6D4" },
    { icon: FileBarChart, name: "Project Report Formatter", desc: "Generate formatted reports", slug: "project-report-formatter", color: "#10B981" },
    { icon: NotebookPen, name: "Notes Converter", desc: "Convert notes between formats", slug: "notes-converter", color: "#F59E0B" },
    { icon: Quote, name: "Citation Generator", desc: "APA, MLA, IEEE citations", slug: "citation-generator", color: "#EC4899" },
    { icon: BookOpen, name: "Reference Generator", desc: "Auto-create bibliographies", slug: "reference-generator", color: "#8B5CF6" },
    { icon: Calendar, name: "Study Planner", desc: "AI-optimized study schedules", slug: "study-planner", color: "#A855F7" },
    { icon: Timer, name: "Exam Countdown", desc: "Track exam preparation", slug: "exam-countdown", color: "#EF4444" },
    { icon: LayoutGrid, name: "Timetable Generator", desc: "Auto-generate timetables", slug: "timetable-generator", color: "#0EA5E9" },
  ],
  career: [
    { icon: UserCheck, name: "Resume Builder", desc: "Professional ATS-friendly resumes", slug: "resume-builder", color: "#4F46E5" },
    { icon: ClipboardList, name: "CV Builder", desc: "Comprehensive academic CVs", slug: "cv-builder", color: "#7C3AED" },
  ],
  calculators: [
    { icon: Calculator, name: "CGPA Calculator", desc: "Calculate semester & overall CGPA", slug: "cgpa-calculator", color: "#3B82F6" },
    { icon: Percent, name: "Percentage Calculator", desc: "Quick percentage calculations", slug: "percentage-calculator", color: "#14B8A6" },
    { icon: CalendarCheck, name: "Attendance Calculator", desc: "Track attendance percentage", slug: "attendance-calculator", color: "#F97316" },
    { icon: ArrowLeftRight, name: "GPA Converter", desc: "Convert between GPA scales", slug: "gpa-converter", color: "#6366F1" },
  ],
};

export function StudentHubSection() {
  const [activeTab, setActiveTab] = useState("academic");

  const currentTools = studentTools[activeTab as keyof typeof studentTools];

  return (
    <section className="section-padding relative" id="student-hub">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20 mb-4">
              <GraduationCap className="w-3.5 h-3.5" />
              STUDENT PRODUCTIVITY HUB
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light mb-4">
              Built for{" "}
              <span className="gradient-text">student success</span>
            </h2>
            <p className="text-lg text-light-400">
              14 essential tools designed specifically for students — from resume building to exam prep.
            </p>
          </div>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal delay={100}>
          <div className="flex items-center justify-center gap-2 mb-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? "gradient-bg text-white shadow-lg shadow-primary/25"
                    : "glass text-light-400 hover:text-light hover:bg-white/[0.06]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {currentTools.map((tool, i) => (
            <ScrollReveal key={tool.slug} delay={i * 80}>
              <Link
                href={`/tools/student/${tool.slug}`}
                className="glass glass-hover rounded-xl p-5 flex items-start gap-4 group cursor-pointer h-full"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${tool.color}15` }}
                >
                  <tool.icon className="w-5 h-5" style={{ color: tool.color }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-light mb-1 group-hover:text-primary-200 transition-colors">{tool.name}</h3>
                  <p className="text-xs text-light-500">{tool.desc}</p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <div className="text-center mt-10">
            <Link
              href="/tools?category=student"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-accent/20 text-sm font-semibold text-accent hover:bg-accent/5 hover:border-accent/40 transition-all group"
            >
              All Student Tools
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
