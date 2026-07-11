"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface DSAPhase {
  phase: number;
  title: string;
  topics: string[];
  problemsPerDay: number;
  weeklyTarget: number;
  color: string;
  icon: string;
}

const dsaPhases: DSAPhase[] = [
  {
    phase: 1,
    title: "Fundamentals",
    topics: ["Arrays", "Strings", "Hashing"],
    problemsPerDay: 3,
    weeklyTarget: 21,
    color: "from-blue-500 to-cyan-400",
    icon: "🔤",
  },
  {
    phase: 2,
    title: "Data Structures",
    topics: ["Linked List", "Stack", "Queue"],
    problemsPerDay: 3,
    weeklyTarget: 21,
    color: "from-cyan-500 to-blue-400",
    icon: "🔗",
  },
  {
    phase: 3,
    title: "Advanced Structures",
    topics: ["Trees", "BST", "Heap"],
    problemsPerDay: 2,
    weeklyTarget: 14,
    color: "from-green-500 to-emerald-400",
    icon: "🌳",
  },
  {
    phase: 4,
    title: "Mastery",
    topics: ["Graph", "Dynamic Programming", "System Design Basics"],
    problemsPerDay: 2,
    weeklyTarget: 14,
    color: "from-purple-500 to-pink-400",
    icon: "🧠",
  },
];

const problemData = [
  { week: "W1", count: 18 },
  { week: "W2", count: 21 },
  { week: "W3", count: 15 },
  { week: "W4", count: 24 },
  { week: "W5", count: 20 },
  { week: "W6", count: 25 },
  { week: "W7", count: 22 },
  { week: "W8", count: 28 },
];

export default function DSARoadmap() {
  const [selectedPhase, setSelectedPhase] = useState(0);
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const totalSolved = Object.values(solved).filter(Boolean).length;

  const toggleSolved = (key: string) => {
    setSolved((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem("mission_dsa_solved", JSON.stringify(next));
      return next;
    });
  };

  return (
    <section id="dsa" className="relative py-24 md:py-32 bg-[#0a0e1a] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-xs font-mono tracking-[0.3em] text-blue-400/60 bg-blue-500/10 px-4 py-2 rounded border border-blue-500/20">
              🧮 DSA • ROADMAP
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            DSA MASTERY
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              ROADMAP
            </span>
          </h2>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "Problems Solved", value: totalSolved, icon: "✅" },
            { label: "Weekly Target", value: "70+", icon: "🎯" },
            { label: "Current Streak", value: "12 days", icon: "🔥" },
            { label: "Platform", value: "LeetCode", icon: "💻" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-sm text-center"
            >
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-lg font-bold text-white">{stat.value}</div>
              <div className="text-[10px] font-mono text-blue-400/60">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Phases */}
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {dsaPhases.map((phase, i) => (
                <motion.button
                  key={phase.phase}
                  onClick={() => setSelectedPhase(i)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-lg text-xs font-mono transition-all ${
                    selectedPhase === i
                      ? `bg-gradient-to-r ${phase.color} text-white`
                      : "bg-blue-500/5 border border-blue-500/20 text-blue-400/60"
                  }`}
                >
                  Phase {phase.phase}: {phase.title}
                </motion.button>
              ))}
            </div>

            {dsaPhases.map(
              (phase, i) =>
                selectedPhase === i && (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl">{phase.icon}</span>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          Phase {phase.phase}: {phase.title}
                        </h3>
                        <p className="text-xs font-mono text-blue-400/60">
                          {phase.problemsPerDay} problems/day • {phase.weeklyTarget}/week
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {phase.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    {/* Quick Problem Checklist */}
                    <div className="space-y-2">
                      {phase.topics.map((topic) => (
                        <label
                          key={topic}
                          className="flex items-center gap-3 cursor-pointer group p-2 rounded-lg hover:bg-blue-500/5"
                        >
                          <input
                            type="checkbox"
                            checked={solved[`dsa-p${phase.phase}-${topic}`] || false}
                            onChange={() => toggleSolved(`dsa-p${phase.phase}-${topic}`)}
                            className="w-4 h-4 rounded border-blue-500/40 bg-transparent accent-blue-500"
                          />
                          <span
                            className={`text-sm ${
                              solved[`dsa-p${phase.phase}-${topic}`]
                                ? "line-through text-blue-400/40"
                                : "text-blue-200/80"
                            }`}
                          >
                            Master {topic}
                          </span>
                        </label>
                      ))}
                    </div>
                  </motion.div>
                )
            )}
          </div>

          {/* Progress Chart */}
          <div className="space-y-6">
            {/* Weekly Problems Chart */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
            >
              <h3 className="text-sm font-bold text-white mb-6">📈 WEEKLY PROBLEMS</h3>
              <div className="flex items-end gap-2 h-36">
                {problemData.map((item, i) => {
                  const heightPct = (item.count / 30) * 100;
                  return (
                    <motion.div
                      key={item.week}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${heightPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.08 }}
                      className="flex-1 flex flex-col items-center justify-end"
                    >
                      <span className="text-[10px] font-mono text-blue-300/80 mb-1 opacity-0 group-hover:opacity-100">
                        {item.count}
                      </span>
                      <div className="w-full rounded-lg bg-gradient-to-t from-blue-500/60 to-cyan-400/40 min-h-[4px]" />
                      <span className="text-[9px] font-mono text-blue-400/40 mt-1">
                        {item.week}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Daily Tracker */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
            >
              <h3 className="text-sm font-bold text-white mb-4">📋 DAILY TRACKER</h3>
              <div className="grid grid-cols-7 gap-2 mb-4">
                {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                  <div
                    key={i}
                    className="text-center p-2 rounded-lg bg-blue-500/10 border border-blue-500/20"
                  >
                    <div className="text-[10px] font-mono text-blue-400/40">{day}</div>
                    <div className="text-xs font-bold text-white mt-1">
                      {i < 5 ? "✓" : "—"}
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center">
                <span className="text-xs font-mono text-blue-400/60">
                  5/7 days active this week
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
