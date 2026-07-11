"use client";

import { useEffect } from "react";
import HeroSection from "@/components/mission/HeroSection";
import OperationBlueprint from "@/components/mission/OperationBlueprint";
import PhaseRoadmap from "@/components/mission/PhaseRoadmap";
import DailySchedule from "@/components/mission/DailySchedule";
import StudyDashboard from "@/components/mission/StudyDashboard";
import EnglishRoadmap from "@/components/mission/EnglishRoadmap";
import DSARoadmap from "@/components/mission/DSARoadmap";
import InterviewSection from "@/components/mission/InterviewSection";
import AccountabilityDashboard from "@/components/mission/AccountabilityDashboard";
import FitnessRoadmap from "@/components/mission/FitnessRoadmap";
import MindsetSection from "@/components/mission/MindsetSection";
import ImmutableLaws from "@/components/mission/ImmutableLaws";
import FinalDirective from "@/components/mission/FinalDirective";

export default function MissionPage() {
  useEffect(() => {
    // Restore saved progress from localStorage
    const restoreProgress = () => {
      try {
        const checklist = localStorage.getItem("mission_phase_checklist");
        const dailyTasks = localStorage.getItem("mission_daily_tasks");
        const englishProgress = localStorage.getItem("mission_english_progress");
        const dsaSolved = localStorage.getItem("mission_dsa_solved");
        const interview = localStorage.getItem("mission_interview_questions");
        const fitness = localStorage.getItem("mission_fitness");

        if (!checklist && !dailyTasks && !englishProgress && !dsaSolved && !interview && !fitness) {
          // No saved data, nothing to restore
        }
      } catch {
        // localStorage not available
      }
    };
    restoreProgress();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0e1a] overflow-x-hidden">
      {/* Skip to content for accessibility */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg"
      >
        Skip to mission content
      </a>

      {/* Navigation Bar for Mission Page */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0e1a]/80 backdrop-blur-xl border-b border-blue-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-mono tracking-wider text-blue-400/80">
                OP: DEVOPS ELITE
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="/"
                className="text-[10px] font-mono text-blue-400/40 hover:text-blue-300 transition-colors"
              >
                ← BACK TO SITE
              </a>
              <span className="text-[10px] font-mono text-blue-400/20">v1.0</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero">
        <HeroSection />
      </section>

      {/* Transformation Blueprint */}
      <OperationBlueprint />

      {/* Phase Roadmap */}
      <PhaseRoadmap />

      {/* Daily Schedule */}
      <DailySchedule />

      {/* Study Dashboard */}
      <StudyDashboard />

      {/* English Roadmap */}
      <EnglishRoadmap />

      {/* DSA Roadmap */}
      <DSARoadmap />

      {/* Interview Section */}
      <InterviewSection />

      {/* Accountability Dashboard */}
      <AccountabilityDashboard />

      {/* Fitness Roadmap */}
      <FitnessRoadmap />

      {/* Mindset Section */}
      <MindsetSection />

      {/* Immutable Laws */}
      <ImmutableLaws />

      {/* Final Directive */}
      <FinalDirective />

      {/* Progress Savers */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => {
            try {
              const keys = [
                "mission_phase_checklist",
                "mission_daily_tasks",
                "mission_english_progress",
                "mission_dsa_solved",
                "mission_interview_questions",
                "mission_fitness",
              ];
              const data: Record<string, unknown> = {};
              keys.forEach((key) => {
                const val = localStorage.getItem(key);
                if (val) data[key] = JSON.parse(val);
              });
              localStorage.setItem("mission_backup", JSON.stringify(data));
              alert("✅ Progress saved to backup!");
            } catch {
              alert("⚠️ Could not save backup");
            }
          }}
          className="px-3 py-2 rounded-lg bg-blue-500/10 border border-blue-500/30 backdrop-blur-xl text-[10px] font-mono text-blue-400/80 hover:bg-blue-500/20 transition-all"
          title="Save progress backup"
        >
          💾 SAVE
        </button>
      </div>
    </div>
  );
}
