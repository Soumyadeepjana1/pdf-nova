"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PhaseSkill {
  name: string;
  icon: string;
  description: string;
}

interface Phase {
  id: number;
  title: string;
  subtitle: string;
  timeline: string;
  progress: number;
  color: string;
  gradient: string;
  skills: PhaseSkill[];
  milestones: string[];
  capstone: string;
  resources: string[];
}

const phases: Phase[] = [
  {
    id: 1,
    title: "PHASE 1",
    subtitle: "FOUNDATIONS",
    timeline: "Months 1-3",
    progress: 90,
    color: "from-blue-500 to-cyan-400",
    gradient: "from-blue-600/20 via-cyan-500/10 to-transparent",
    skills: [
      { name: "Linux", icon: "🐧", description: "System administration, commands, permissions" },
      { name: "Networking", icon: "🌐", description: "TCP/IP, DNS, HTTP/HTTPS, protocols" },
      { name: "Git & GitHub", icon: "🔀", description: "Version control, branching, collaboration" },
      { name: "Bash Scripting", icon: "⌨️", description: "Automation, cron jobs, scripting" },
      { name: "Python", icon: "🐍", description: "Automation, scripting, problem-solving" },
    ],
    milestones: [
      "Complete Linux administration basics",
      "Master networking fundamentals",
      "100+ Git commits across projects",
      "10 automation scripts in Bash",
      "Python projects on GitHub",
    ],
    capstone: "Automated Server Setup Script using Bash & Python",
    resources: ["Linux Journey", "NetworkChuck", "GitHub Docs", "Python.org"],
  },
  {
    id: 2,
    title: "PHASE 2",
    subtitle: "CONTAINERIZATION & CLOUD",
    timeline: "Months 4-6",
    progress: 75,
    color: "from-cyan-500 to-blue-400",
    gradient: "from-cyan-600/20 via-blue-500/10 to-transparent",
    skills: [
      { name: "Docker", icon: "🐳", description: "Containers, images, compose, registry" },
      { name: "Kubernetes", icon: "☸️", description: "Pods, services, deployments, clusters" },
      { name: "AWS", icon: "☁️", description: "EC2, S3, VPC, IAM, Lambda" },
      { name: "Python Automation", icon: "⚙️", description: "Boto3, automation scripts, tools" },
    ],
    milestones: [
      "Dockerize 3 applications",
      "Deploy Kubernetes cluster",
      "AWS Solutions Architect basics",
      "Automate AWS with Boto3",
    ],
    capstone: "Deploy Microservices Architecture on AWS EKS with Docker & Kubernetes",
    resources: ["Docker Docs", "K8s Official", "AWS Free Tier", "A Cloud Guru"],
  },
  {
    id: 3,
    title: "PHASE 3",
    subtitle: "CI/CD & INFRASTRUCTURE",
    timeline: "Months 7-9",
    progress: 60,
    color: "from-green-500 to-emerald-400",
    gradient: "from-green-600/20 via-emerald-500/10 to-transparent",
    skills: [
      { name: "Jenkins", icon: "🔧", description: "Pipelines, plugins, automation" },
      { name: "CI/CD", icon: "🔄", description: "Continuous integration & deployment" },
      { name: "Terraform", icon: "🏗️", description: "IaC, modules, state management" },
      { name: "GitHub Actions", icon: "⚡", description: "Workflows, runners, automation" },
      { name: "Advanced AWS", icon: "☁️", description: "CloudFormation, ECS, advanced services" },
    ],
    milestones: [
      "Build complete CI/CD pipeline",
      "Infrastructure as Code with Terraform",
      "GitHub Actions automation",
      "Advanced AWS architecture",
    ],
    capstone: "End-to-End CI/CD Pipeline with Jenkins, Terraform & GitHub Actions on AWS",
    resources: ["Jenkins Docs", "Terraform Docs", "GitHub Actions", "AWS Docs"],
  },
  {
    id: 4,
    title: "PHASE 4",
    subtitle: "MONITORING & INTERVIEW PREP",
    timeline: "Months 10-12",
    progress: 45,
    color: "from-purple-500 to-pink-400",
    gradient: "from-purple-600/20 via-pink-500/10 to-transparent",
    skills: [
      { name: "Monitoring", icon: "📊", description: "Metrics, logs, tracing, alerting" },
      { name: "Prometheus", icon: "📈", description: "Time-series data, queries, alerts" },
      { name: "Grafana", icon: "📉", description: "Dashboards, visualization, analytics" },
      { name: "System Design", icon: "🏛️", description: "Architecture, scalability, patterns" },
      { name: "DSA", icon: "🧮", description: "Problem-solving, algorithms, data structures" },
    ],
    milestones: [
      "Set up complete monitoring stack",
      "Create Grafana dashboards",
      "System design document",
      "100+ LeetCode problems",
      "Mock interviews completed",
    ],
    capstone: "Full Production Monitoring Stack with Prometheus, Grafana & Alerting",
    resources: ["Prometheus Docs", "Grafana Docs", "System Design Primer", "LeetCode"],
  },
];

export default function PhaseRoadmap() {
  const [activePhase, setActivePhase] = useState(0);
  const [checklist, setChecklist] = useState<Record<string, boolean>>({});

  const toggleChecklist = (key: string) => {
    setChecklist((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem("mission_phase_checklist", JSON.stringify(next));
      return next;
    });
  };

  return (
    <section id="roadmap" className="relative py-24 md:py-32 bg-[#0a0e1a] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]" />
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
              🗺️ STRATEGIC ROADMAP • 4 PHASES
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            THE DEVOPS ELITE
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              PHASE ROADMAP
            </span>
          </h2>
          <p className="text-blue-200/60 font-mono text-sm max-w-2xl mx-auto">
            12 months • 4 phases • From zero to DevOps Engineer
          </p>
        </motion.div>

        {/* Phase Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {phases.map((phase, i) => (
            <motion.button
              key={phase.id}
              onClick={() => setActivePhase(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2.5 rounded-xl text-sm font-mono transition-all ${
                activePhase === i
                  ? `bg-gradient-to-r ${phase.color} text-white shadow-lg`
                  : "bg-blue-500/5 border border-blue-500/20 text-blue-400/60 hover:bg-blue-500/10"
              }`}
            >
              {phase.title}
            </motion.button>
          ))}
        </div>

        {/* Active Phase Content */}
        <AnimatePresence mode="wait">
          {phases.map(
            (phase, i) =>
              activePhase === i && (
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  {/* Phase Header */}
                  <div
                    className={`p-6 md:p-8 rounded-2xl bg-gradient-to-br ${phase.gradient} border border-blue-500/20 backdrop-blur-xl mb-8`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-mono tracking-wider text-blue-400/60">
                            {phase.timeline}
                          </span>
                        </div>
                        <h3 className="text-2xl md:text-3xl font-black text-white">
                          {phase.title}{" "}
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                            {phase.subtitle}
                          </span>
                        </h3>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black text-white">{phase.progress}%</div>
                        <div className="text-xs font-mono text-blue-400/60">COMPLETE</div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 rounded-full bg-blue-900/40 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${phase.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${phase.color} relative`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer-effect" />
                      </motion.div>
                    </div>
                  </div>

                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* Skills Cards */}
                    <div className="lg:col-span-2">
                      <div className="grid sm:grid-cols-2 gap-4">
                        {phase.skills.map((skill, j) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: j * 0.1 }}
                            whileHover={{ y: -4 }}
                            className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-sm hover:bg-blue-500/10 transition-all group"
                          >
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-2xl">{skill.icon}</span>
                              <h4 className="font-bold text-white text-sm">{skill.name}</h4>
                            </div>
                            <p className="text-xs text-blue-300/60">{skill.description}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Milestones & Capstone */}
                    <div className="space-y-6">
                      {/* Milestones */}
                      <div className="p-5 rounded-xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-sm">
                        <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                          <span className="text-yellow-400">🏆</span> MILESTONES
                        </h4>
                        <div className="space-y-3">
                          {phase.milestones.map((m, j) => {
                            const key = `phase-${phase.id}-milestone-${j}`;
                            return (
                              <label
                                key={key}
                                className="flex items-start gap-3 cursor-pointer group"
                              >
                                <input
                                  type="checkbox"
                                  checked={checklist[key] || false}
                                  onChange={() => toggleChecklist(key)}
                                  className="mt-0.5 w-4 h-4 rounded border-blue-500/40 bg-transparent accent-blue-500"
                                />
                                <span
                                  className={`text-xs font-mono transition-all ${
                                    checklist[key]
                                      ? "text-blue-400/40 line-through"
                                      : "text-blue-200/70"
                                  }`}
                                >
                                  {m}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* Capstone */}
                      <div className="p-5 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 backdrop-blur-sm">
                        <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                          <span className="text-blue-400">🚀</span> CAPSTONE PROJECT
                        </h4>
                        <p className="text-xs text-blue-200/80 font-mono leading-relaxed">
                          {phase.capstone}
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <span className="text-[10px] font-mono text-blue-400/50">Resources:</span>
                          <div className="flex gap-2">
                            {phase.resources.map((r) => (
                              <span
                                key={r}
                                className="text-[10px] px-2 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-300/60"
                              >
                                {r}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
          )}
        </AnimatePresence>

        {/* Phase Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {phases.map((phase) => (
            <div
              key={phase.id}
              className={`p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-sm ${
                activePhase === phase.id - 1 ? "ring-1 ring-blue-500/40" : ""
              }`}
            >
              <div className="text-xs font-mono text-blue-400/60 mb-1">{phase.title}</div>
              <div className="text-lg font-bold text-white mb-1">{phase.progress}%</div>
              <div className="h-1.5 rounded-full bg-blue-900/40 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${phase.color}`}
                  style={{ width: `${phase.progress}%` }}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
