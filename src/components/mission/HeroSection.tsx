"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const skills = [
  "Linux • Networking • Git & GitHub • Bash • Python",
  "Docker • Kubernetes • AWS • Python Automation",
  "Jenkins • CI/CD • Terraform • GitHub Actions • Advanced AWS",
  "Monitoring • Prometheus • Grafana • System Design • DSA",
];

const milestones = [
  { label: "Phase 1", date: "Linux & Python", progress: 25 },
  { label: "Phase 2", date: "Docker & AWS", progress: 50 },
  { label: "Phase 3", date: "CI/CD & Terraform", progress: 75 },
  { label: "Phase 4", date: "Monitoring & Interview Prep", progress: 100 },
];

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [glitchText, setGlitchText] = useState(false);

  useEffect(() => {
    setMounted(true);
    const targetDate = new Date("March 1, 2027 00:00:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    // Rotate skills
    const skillInterval = setInterval(() => {
      setCurrentSkillIndex((prev) => (prev + 1) % skills.length);
    }, 4000);

    // Glitch effect
    const glitchInterval = setInterval(() => {
      setGlitchText(true);
      setTimeout(() => setGlitchText(false), 200);
    }, 5000);

    return () => {
      clearInterval(timer);
      clearInterval(skillInterval);
      clearInterval(glitchInterval);
    };
  }, []);

  if (!mounted) {
    return (
      <section className="relative min-h-screen bg-[#0a0e1a] flex items-center justify-center overflow-hidden">
        <div className="w-full h-full" />
      </section>
    );
  }

  const timeUnits = [
    { value: timeLeft.days, label: "DAYS" },
    { value: timeLeft.hours, label: "HOURS" },
    { value: timeLeft.minutes, label: "MINUTES" },
    { value: timeLeft.seconds, label: "SECONDS" },
  ];

  return (
    <section className="relative min-h-screen bg-[#0a0e1a] flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Gradient Orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[150px]" />

        {/* Scanline Effect */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(59, 130, 246, 0.1) 2px, rgba(59, 130, 246, 0.1) 4px)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        {/* Top Label */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-mono text-blue-400 tracking-[0.2em] uppercase">
              System Active • Mission Standby
            </span>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-8"
        >
          <div className="inline-block mb-6">
            <span
              className={`text-xs font-mono tracking-[0.3em] text-blue-400/80 bg-blue-500/10 px-4 py-2 rounded border border-blue-500/20 ${
                glitchText ? "opacity-50" : ""
              }`}
            >
              ⚡ DIRECTIVE 001 • CLASSIFIED
            </span>
          </div>

          <h1
            className={`text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4 transition-all duration-200 ${
              glitchText ? "translate-x-1 skew-x-2" : ""
            }`}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">
              OPERATION
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-blue-400">
              DEVOPS ELITE
            </span>
          </h1>

          <p className="text-lg md:text-xl text-blue-200/60 max-w-3xl mx-auto font-mono">
            &ldquo;The only way to do great work is to love what you do.&rdquo;
            <br />
            <span className="text-blue-400/40 text-sm">— Steve Jobs</span>
          </p>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex gap-4 md:gap-6 p-4 md:p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl">
            {timeUnits.map((unit, index) => (
              <div key={unit.label} className="text-center">
                <div className="relative">
                  <div className="text-3xl md:text-5xl lg:text-6xl font-black text-white font-mono tabular-nums">
                    <span className="bg-gradient-to-b from-white to-blue-200 text-transparent bg-clip-text">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="text-[10px] md:text-xs font-mono tracking-[0.2em] text-blue-400/60 mt-1">
                    {unit.label}
                  </div>
                </div>
                {index < timeUnits.length - 1 && (
                  <span className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-blue-500/40 text-2xl">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Mission Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-10"
        >
          {[
            { label: "Deadline", value: "March 2027" },
            { label: "Duration", value: "~1000 Days" },
            { label: "Daily Study", value: "8+ Hours" },
            { label: "Skills", value: "20+" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-3 rounded-xl bg-blue-500/5 border border-blue-500/10 backdrop-blur-sm"
            >
              <div className="text-xs font-mono text-blue-400/60 tracking-wider mb-1">
                {stat.label}
              </div>
              <div className="text-sm md:text-base font-bold text-white">
                {stat.value}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Skills Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="max-w-4xl mx-auto mb-10"
        >
          <div className="relative overflow-hidden rounded-xl bg-blue-500/5 border border-blue-500/10 backdrop-blur-sm p-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-blue-400/80 whitespace-nowrap">
                SKILLS TO MASTER:
              </span>
              <div className="h-[1px] flex-1 bg-blue-500/20" />
            </div>
            <motion.div
              key={currentSkillIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="mt-3 text-sm md:text-base text-blue-200/80 font-mono text-center"
            >
              {skills[currentSkillIndex]}
            </motion.div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#blueprint"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 rounded-xl font-bold text-base overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500" />
            <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center gap-2 text-white">
              <span>▶</span> START MISSION
              <span className="text-white/60 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </span>
          </motion.a>

          <motion.a
            href="#roadmap"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl border border-blue-500/30 text-blue-300 font-semibold hover:bg-blue-500/10 transition-all backdrop-blur-sm"
          >
            VIEW ROADMAP
          </motion.a>
        </motion.div>

        {/* Progress Dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center gap-2 mt-12"
        >
          {milestones.map((m, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500/40" />
              <span className="text-[10px] font-mono text-blue-400/40">
                {m.label}
              </span>
              {i < milestones.length - 1 && (
                <div className="w-4 h-[1px] bg-blue-500/20" />
              )}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-blue-400/40 tracking-widest">
          SCROLL
        </span>
        <div className="w-5 h-8 border border-blue-500/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-blue-400/60 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
}
