"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface StudyData {
  daily: { target: number; current: number };
  weekly: { target: number; current: number };
  monthly: { target: number; current: number };
}

const weekData = [
  { day: "Mon", hours: 6.5 },
  { day: "Tue", hours: 7.2 },
  { day: "Wed", hours: 8.0 },
  { day: "Thu", hours: 5.5 },
  { day: "Fri", hours: 7.8 },
  { day: "Sat", hours: 9.0 },
  { day: "Sun", hours: 8.5 },
];

const monthLabels = ["W1", "W2", "W3", "W4"];
const monthHours = [42, 48, 45, 52];

export default function StudyDashboard() {
  const [studyData, setStudyData] = useState<StudyData>({
    daily: { target: 8, current: 7.2 },
    weekly: { target: 56, current: 52.5 },
    monthly: { target: 224, current: 187 },
  });

  const [activeChart, setActiveChart] = useState<"weekly" | "monthly">("weekly");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("mission_study_data");
    if (saved) {
      try {
        setStudyData(JSON.parse(saved));
      } catch {}
    }
  }, []);

  const dailyPercent = (studyData.daily.current / studyData.daily.target) * 100;
  const weeklyPercent = (studyData.weekly.current / studyData.weekly.target) * 100;
  const monthlyPercent = (studyData.monthly.current / studyData.monthly.target) * 100;

  return (
    <section id="study-dashboard" className="relative py-24 md:py-32 bg-[#0a0e1a] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-xs font-mono tracking-[0.3em] text-blue-400/60 bg-blue-500/10 px-4 py-2 rounded border border-blue-500/20">
              📊 STUDY ANALYTICS • DASHBOARD
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            STUDY HOURS
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              DASHBOARD
            </span>
          </h2>
        </motion.div>

        {/* Target Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { label: "Daily Target", current: studyData.daily.current, target: studyData.daily.target, percent: dailyPercent },
            { label: "Weekly Target", current: studyData.weekly.current, target: studyData.weekly.target, percent: weeklyPercent },
            { label: "Monthly Target", current: studyData.monthly.current, target: studyData.monthly.target, percent: monthlyPercent },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
            >
              <div className="text-xs font-mono text-blue-400/60 mb-2">{item.label}</div>
              <div className="flex items-end gap-2 mb-4">
                <span className="text-4xl font-black text-white">
                  {item.current}
                  <span className="text-xl text-blue-400/60">h</span>
                </span>
                <span className="text-sm text-blue-400/40 mb-1">/ {item.target}h</span>
              </div>
              <div className="h-2.5 rounded-full bg-blue-900/40 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.min(item.percent, 100)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, delay: i * 0.2 }}
                  className={`h-full rounded-full bg-gradient-to-r ${
                    item.percent >= 100
                      ? "from-green-500 to-emerald-400"
                      : item.percent >= 75
                      ? "from-blue-500 to-cyan-400"
                      : "from-yellow-500 to-orange-400"
                  }`}
                />
              </div>
              <div className="mt-2 text-xs font-mono text-blue-400/40">
                {item.percent >= 100 ? "🎯 TARGET ACHIEVED" : `${Math.round(item.percent)}% complete`}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 md:p-8 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
        >
          {/* Chart Tabs */}
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-white">PROGRESS CHARTS</h3>
            <div className="flex gap-2">
              {(["weekly", "monthly"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveChart(tab)}
                  className={`px-4 py-2 rounded-lg text-xs font-mono transition-all ${
                    activeChart === tab
                      ? "bg-blue-500/20 text-blue-300 border border-blue-500/40"
                      : "bg-blue-500/5 text-blue-400/60 border border-blue-500/10 hover:bg-blue-500/10"
                  }`}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Bar Chart */}
          <div className="relative">
            {/* Chart Area */}
            <div className="flex items-end gap-3 md:gap-4 h-48">
              {(activeChart === "weekly" ? weekData : monthLabels.map((l, i) => ({ day: l, hours: monthHours[i] }))).map(
                (item, i) => {
                  const maxHours = activeChart === "weekly" ? 10 : 60;
                  const heightPercent = (item.hours / maxHours) * 100;
                  return (
                    <motion.div
                      key={item.day}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${heightPercent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="flex-1 flex flex-col items-center justify-end group"
                    >
                      <span className="text-[10px] font-mono text-blue-300/80 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {item.hours}h
                      </span>
                      <div className="w-full rounded-lg bg-gradient-to-t from-blue-500/60 to-cyan-400/40 hover:from-blue-400/80 hover:to-cyan-300/60 transition-all cursor-pointer relative min-h-[4px]">
                        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-transparent rounded-lg" />
                      </div>
                      <span className="text-[10px] font-mono text-blue-400/40 mt-2">{item.day}</span>
                    </motion.div>
                  );
                }
              )}
            </div>

            {/* Reference lines */}
            <div className="absolute inset-0 pointer-events-none">
              {[25, 50, 75].map((pct) => (
                <div
                  key={pct}
                  className="absolute left-0 right-0 border-t border-blue-500/5"
                  style={{ bottom: `${pct}%` }}
                />
              ))}
            </div>
          </div>

          {/* Stats Footer */}
          <div className="mt-8 pt-6 border-t border-blue-500/10 grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-xs font-mono text-blue-400/60">AVERAGE DAILY</div>
              <div className="text-xl font-bold text-white">
                {activeChart === "weekly"
                  ? (weekData.reduce((a, b) => a + b.hours, 0) / 7).toFixed(1)
                  : (monthHours.reduce((a, b) => a + b, 0) / 4).toFixed(1)}
                <span className="text-xs text-blue-400/40">h</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs font-mono text-blue-400/60">TOTAL</div>
              <div className="text-xl font-bold text-white">
                {activeChart === "weekly"
                  ? weekData.reduce((a, b) => a + b.hours, 0).toFixed(1)
                  : monthHours.reduce((a, b) => a + b, 0)}
                <span className="text-xs text-blue-400/40">h</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs font-mono text-blue-400/60">CONSISTENCY</div>
              <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
                A+
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
