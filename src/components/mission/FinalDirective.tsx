"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function FinalDirective() {
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    const phases = [90, 75, 60, 45];
    const average = Math.round(phases.reduce((a, b) => a + b, 0) / phases.length);
    // Animate the number
    let start = 0;
    const timer = setInterval(() => {
      start += 1;
      setOverallProgress(start);
      if (start >= average) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  const goals = [
    { label: "Linux Mastery", progress: 90 },
    { label: "Docker & K8s", progress: 75 },
    { label: "AWS Cloud", progress: 70 },
    { label: "CI/CD Pipelines", progress: 65 },
    { label: "Monitoring Stack", progress: 45 },
    { label: "Interview Ready", progress: 60 },
  ];

  return (
    <section id="final-directive" className="relative py-24 md:py-32 bg-[#0a0e1a] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[200px]" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block mb-4">
              <span className="text-xs font-mono tracking-[0.3em] text-blue-400/60 bg-blue-500/10 px-4 py-2 rounded border border-blue-500/20">
                ⚡ FINAL DIRECTIVE • COMPLETE THE MISSION
              </span>
            </div>
          </motion.div>

          {/* Main Quote */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-6">
              &ldquo;March 2027 arrives whether you&apos;re ready or not.{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 mt-2">
                The only variable is who you become before it does.
              </span>&rdquo;
            </h2>
          </motion.div>

          {/* Mission Completion Progress */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-cyan-500/10 border border-blue-500/20 backdrop-blur-2xl mb-8"
          >
            <div className="text-center mb-8">
              <div className="text-xs font-mono text-blue-400/60 mb-2">OVERALL MISSION COMPLETION</div>
              <div className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400">
                {overallProgress}%
              </div>
            </div>

            {/* Giant Progress Bar */}
            <div className="h-4 rounded-full bg-blue-900/40 overflow-hidden mb-8">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${overallProgress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 2.5, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400 relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer-effect" />
              </motion.div>
            </div>

            {/* Goal Dashboard */}
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {goals.map((goal, i) => (
                <motion.div
                  key={goal.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-blue-200/80">{goal.label}</span>
                    <span className="text-xs font-mono text-blue-400/60">{goal.progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-blue-900/40 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${goal.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: i * 0.15 }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex flex-col items-center gap-4 p-8 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl">
              <span className="text-4xl">🎯</span>
              <p className="text-sm md:text-base text-blue-200/80 font-mono max-w-lg">
                The mission is clear. The path is set. The only thing standing between you and your goal is the work you put in between now and March 2027.
              </p>
              <motion.a
                href="#hero"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 rounded-xl font-bold text-base overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500" />
                <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2 text-white">
                  <span>⬆</span> BACK TO TOP — THE MISSION CONTINUES
                </span>
              </motion.a>
            </div>
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-blue-400/30">
              <span>OPERATION DEVOPS ELITE</span>
              <span>•</span>
              <span>CLASSIFIED</span>
              <span>•</span>
              <span>SYSTEM ACTIVE</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
