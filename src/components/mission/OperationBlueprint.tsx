"use client";

import { motion } from "framer-motion";

const objectives = [
  "Master Linux, Networking, Git, Bash & Python fundamentals",
  "Become proficient in Docker, Kubernetes & AWS Cloud",
  "Build end-to-end CI/CD pipelines with Jenkins & Terraform",
  "Master monitoring, system design & interview preparation",
  "Land a DevOps Engineer role at a product-based company",
];

const skillsData = [
  { name: "Linux & Scripting", progress: 90, color: "from-blue-500 to-cyan-400" },
  { name: "Containerization", progress: 80, color: "from-cyan-500 to-blue-400" },
  { name: "Cloud (AWS)", progress: 75, color: "from-orange-500 to-yellow-400" },
  { name: "CI/CD & Automation", progress: 70, color: "from-green-500 to-emerald-400" },
  { name: "Monitoring & DSA", progress: 65, color: "from-purple-500 to-pink-400" },
  { name: "Interview Readiness", progress: 60, color: "from-red-500 to-rose-400" },
];

export default function OperationBlueprint() {
  return (
    <section id="blueprint" className="relative py-24 md:py-32 bg-[#0a0e1a] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px]" />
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
              📋 BRIEFING DOCUMENT • LEVEL 2
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            ELITE TRANSFORMATION
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              BLUEPRINT
            </span>
          </h2>
          <p className="text-blue-200/60 font-mono text-sm max-w-2xl mx-auto">
            Target: DevOps Engineer at a Product-Based Company
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Mission Objectives */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 md:p-8 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
          >
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                🎯
              </span>
              MISSION OBJECTIVES
            </h3>
            <div className="space-y-4">
              {objectives.map((obj, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 group"
                >
                  <div className="mt-1 w-5 h-5 rounded-full border border-blue-500/30 flex items-center justify-center flex-shrink-0 group-hover:border-blue-400/60 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-blue-400/60" />
                  </div>
                  <span className="text-sm md:text-base text-blue-200/70 group-hover:text-blue-200 transition-colors">
                    {obj}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Progress Dashboard Mini */}
            <div className="mt-8 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-blue-400/60">OVERALL MISSION PROGRESS</span>
                <span className="text-xs font-mono text-blue-300">73%</span>
              </div>
              <div className="h-2 rounded-full bg-blue-900/40 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "73%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                />
              </div>
              <div className="flex justify-between mt-2 text-[10px] font-mono text-blue-400/40">
                <span>Phase 1</span>
                <span>Phase 2</span>
                <span>Phase 3</span>
                <span>Phase 4</span>
              </div>
            </div>
          </motion.div>

          {/* Skills Overview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 md:p-8 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
          >
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                ⚡
              </span>
              SKILLS PROFICIENCY
            </h3>
            <div className="space-y-5">
              {skillsData.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm text-blue-200/80">{skill.name}</span>
                    <span className="text-xs font-mono text-blue-400/60">{skill.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-blue-900/40 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: i * 0.15, ease: "easeOut" }}
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color} relative`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer-effect" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
