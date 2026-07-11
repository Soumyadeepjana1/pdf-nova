"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Metric {
  label: string;
  value: number;
  target: number;
  unit: string;
  icon: string;
  color: string;
}

const metrics: Metric[] = [
  { label: "Study Hours", value: 52, target: 56, unit: "h", icon: "📚", color: "from-blue-500 to-cyan-400" },
  { label: "GitHub Commits", value: 28, target: 35, unit: "", icon: "💻", color: "from-green-500 to-emerald-400" },
  { label: "LeetCode Problems", value: 18, target: 21, unit: "", icon: "🧮", color: "from-purple-500 to-pink-400" },
  { label: "Mock Interviews", value: 2, target: 4, unit: "", icon: "🎤", color: "from-orange-500 to-yellow-400" },
  { label: "LinkedIn Posts", value: 3, target: 5, unit: "", icon: "💼", color: "from-blue-500 to-indigo-400" },
  { label: "Projects Completed", value: 1, target: 3, unit: "", icon: "🚀", color: "from-cyan-500 to-blue-400" },
];

export default function AccountabilityDashboard() {
  const [animatedValues, setAnimatedValues] = useState(metrics.map(() => 0));

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValues(metrics.map((m) => m.value));
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const overallProgress = Math.round(
    metrics.reduce((acc, m) => acc + (m.value / m.target) * 100, 0) / metrics.length
  );

  return (
    <section id="accountability" className="relative py-24 md:py-32 bg-[#0a0e1a] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-green-500/5 rounded-full blur-[120px]" />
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
              📊 WEEKLY REVIEW • ACCOUNTABILITY
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            WEEKLY ACCOUNTABILITY
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              DASHBOARD
            </span>
          </h2>
        </motion.div>

        {/* Overall Progress */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto mb-12 text-center"
        >
          <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl">
            <div className="text-xs font-mono text-blue-400/60 mb-2">OVERALL WEEKLY COMPLETION</div>
            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 mb-2">
              {overallProgress}%
            </div>
            <div className="h-3 rounded-full bg-blue-900/40 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${overallProgress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500"
              />
            </div>
          </div>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric, i) => {
            const percent = Math.round((metric.value / metric.target) * 100);
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-2xl mb-1">{metric.icon}</div>
                    <div className="text-xs font-mono text-blue-400/60">{metric.label}</div>
                  </div>
                  <div className="text-right">
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      className="text-2xl font-black text-white"
                    >
                      {animatedValues[i]}
                      <span className="text-sm text-blue-400/60">{metric.unit}</span>
                    </motion.div>
                    <div className="text-[10px] font-mono text-blue-400/40">/ {metric.target}</div>
                  </div>
                </div>

                <div className="h-2 rounded-full bg-blue-900/40 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(percent, 100)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: i * 0.15 }}
                    className={`h-full rounded-full bg-gradient-to-r ${metric.color} relative`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent shimmer-effect" />
                  </motion.div>
                </div>

                <div className="mt-2 flex justify-between text-[10px] font-mono">
                  <span
                    className={`${
                      percent >= 100 ? "text-green-400" : percent >= 75 ? "text-blue-400" : "text-yellow-400"
                    }`}
                  >
                    {percent >= 100 ? "✅ Complete" : `${percent}%`}
                  </span>
                  <span className="text-blue-400/40">Target: {metric.target}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Weekly Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border border-blue-500/20 backdrop-blur-xl"
        >
          <h3 className="text-sm font-bold text-white mb-4">📋 WEEKLY SUMMARY</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {metrics.map((m) => {
              const status = m.value >= m.target ? "complete" : m.value >= m.target * 0.75 ? "good" : "needs-work";
              return (
                <div key={m.label} className="text-center p-3 rounded-xl bg-blue-500/5 border border-blue-500/10">
                  <div className="text-xs font-mono text-blue-400/60 mb-1">{m.label}</div>
                  <div className="text-lg font-bold text-white">
                    {m.value}
                    {m.unit}
                  </div>
                  <div
                    className={`text-[10px] font-mono ${
                      status === "complete"
                        ? "text-green-400"
                        : status === "good"
                        ? "text-blue-400"
                        : "text-yellow-400"
                    }`}
                  >
                    {status === "complete" ? "ACHIEVED" : status === "good" ? "ON TRACK" : "NEEDS WORK"}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
