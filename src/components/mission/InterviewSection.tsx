"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface QuestionCategory {
  title: string;
  icon: string;
  questions: string[];
  color: string;
}

const categories: QuestionCategory[] = [
  {
    title: "Linux Interview Questions",
    icon: "🐧",
    color: "from-blue-500 to-cyan-400",
    questions: [
      "Explain the Linux boot process",
      "What is the difference between soft and hard links?",
      "How do you manage permissions in Linux?",
      "Explain process states in Linux",
      "What is the difference between cron and anacron?",
      "How does memory management work in Linux?",
      "Explain the /proc filesystem",
      "What is a systemd service and how do you create one?",
    ],
  },
  {
    title: "Networking Interview Questions",
    icon: "🌐",
    color: "from-cyan-500 to-blue-400",
    questions: [
      "Explain the OSI model layers",
      "What is the difference between TCP and UDP?",
      "How does DNS resolution work?",
      "Explain HTTP/HTTPS and status codes",
      "What is a load balancer and how does it work?",
      "Explain CIDR notation and subnetting",
      "What is the difference between a hub, switch, and router?",
      "How does SSL/TLS handshake work?",
    ],
  },
  {
    title: "Git Interview Questions",
    icon: "🔀",
    color: "from-orange-500 to-yellow-400",
    questions: [
      "Explain Git workflow and branching strategies",
      "What is the difference between merge and rebase?",
      "How do you resolve merge conflicts?",
      "Explain GitFlow vs trunk-based development",
      "What is git stash and when do you use it?",
      "How do you revert a commit?",
      "Explain detached HEAD state",
      "What is the difference between fetch and pull?",
    ],
  },
  {
    title: "Docker Interview Questions",
    icon: "🐳",
    color: "from-blue-500 to-indigo-400",
    questions: [
      "What is the difference between Docker and VM?",
      "Explain Docker architecture",
      "How do you optimize Docker images?",
      "What is Docker Compose?",
      "Explain Docker volumes vs bind mounts",
      "What is a multi-stage build?",
      "How does Docker networking work?",
      "Explain Docker swarm vs Kubernetes",
    ],
  },
  {
    title: "Kubernetes Interview Questions",
    icon: "☸️",
    color: "from-blue-500 to-cyan-400",
    questions: [
      "Explain Kubernetes architecture",
      "What is a pod and how is it different from a container?",
      "How do Deployments and StatefulSets differ?",
      "Explain Kubernetes Services and Ingress",
      "What is a ConfigMap and Secret?",
      "How does horizontal pod autoscaling work?",
      "Explain Kubernetes RBAC",
      "What is Helm and how do you use it?",
    ],
  },
  {
    title: "AWS Interview Questions",
    icon: "☁️",
    color: "from-orange-500 to-red-400",
    questions: [
      "Explain AWS global infrastructure",
      "What is the difference between EC2 and Lambda?",
      "How does VPC peering work?",
      "Explain S3 storage classes",
      "What is IAM and how do you manage access?",
      "How does CloudFront work with S3?",
      "Explain RDS vs DynamoDB",
      "What is CloudFormation and Terraform?",
    ],
  },
  {
    title: "Terraform Interview Questions",
    icon: "🏗️",
    color: "from-purple-500 to-pink-400",
    questions: [
      "What is Infrastructure as Code?",
      "Explain Terraform state management",
      "What is the difference between Terraform and CloudFormation?",
      "Explain Terraform modules",
      "How do you handle secrets in Terraform?",
      "What is Terraform workspace?",
      "Explain terraform plan and apply",
      "What is remote state and how do you use it?",
    ],
  },
  {
    title: "CI/CD Interview Questions",
    icon: "🔄",
    color: "from-green-500 to-emerald-400",
    questions: [
      "Explain CI/CD pipeline stages",
      "What is the difference between Continuous Integration and Continuous Delivery?",
      "How do you handle rollbacks in CI/CD?",
      "Explain blue-green deployment vs canary deployment",
      "What is a Jenkins pipeline?",
      "How do you secure CI/CD pipelines?",
      "Explain GitHub Actions workflow syntax",
      "What is GitOps and how does it work?",
    ],
  },
];

const starExamples = [
  {
    type: "Situation",
    description: "Set the context and background",
    example: "Our deployment process was entirely manual, taking 4+ hours and causing frequent production issues.",
  },
  {
    type: "Task",
    description: "Describe your responsibility",
    example: "As the DevOps lead, I was tasked with automating the entire deployment pipeline.",
  },
  {
    type: "Action",
    description: "Explain what you did",
    example: "I designed and implemented a CI/CD pipeline using Jenkins, Docker, and Terraform, including automated testing and rollback capabilities.",
  },
  {
    type: "Result",
    description: "Share the outcomes",
    example: "Deployment time reduced from 4 hours to 15 minutes, with zero failed deployments in 6 months.",
  },
];

export default function InterviewSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [readiness, setReadiness] = useState(65);
  const [selectedQuestions, setSelectedQuestions] = useState<Record<string, boolean>>({});
  const [showSTAR, setShowSTAR] = useState(false);

  const toggleQuestion = (key: string) => {
    setSelectedQuestions((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem("mission_interview_questions", JSON.stringify(next));
      return next;
    });
  };

  const category = categories[activeCategory];
  const answeredCount = category.questions.filter((q) => selectedQuestions[`${category.title}-${q}`]).length;

  return (
    <section id="interview" className="relative py-24 md:py-32 bg-[#0d1225] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-[120px]" />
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
              🎯 INTERVIEW PREP • ROADMAP
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            INTERVIEW CRACKING
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              ROADMAP
            </span>
          </h2>
        </motion.div>

        {/* Readiness Score */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-md mx-auto mb-12"
        >
          <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl text-center">
            <div className="text-xs font-mono text-blue-400/60 mb-2">INTERVIEW READINESS SCORE</div>
            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              {readiness}%
            </div>
            <div className="mt-4 h-2 rounded-full bg-blue-900/40 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${readiness}%` }}
                viewport={{ once: true }}
                transition={{ duration: 2 }}
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
              />
            </div>
            <div className="mt-3 flex justify-center gap-4 text-[10px] font-mono">
              <button
                onClick={() => setReadiness(Math.max(0, readiness - 5))}
                className="px-2 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400/60 hover:bg-blue-500/20"
              >
                −
              </button>
              <span className="text-blue-400/40">ADJUST SCORE</span>
              <button
                onClick={() => setReadiness(Math.min(100, readiness + 5))}
                className="px-2 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400/60 hover:bg-blue-500/20"
              >
                +
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Categories */}
          <div>
            <div className="space-y-2">
              {categories.map((cat, idx) => (
                <motion.button
                  key={cat.title}
                  onClick={() => setActiveCategory(idx)}
                  whileHover={{ x: 4 }}
                  className={`w-full text-left p-3 rounded-xl transition-all ${
                    activeCategory === idx
                      ? "bg-blue-500/10 border border-blue-500/30"
                      : "bg-blue-500/5 border border-blue-500/10 hover:bg-blue-500/8"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{cat.icon}</span>
                    <span
                      className={`text-xs font-mono ${
                        activeCategory === idx ? "text-blue-300" : "text-blue-400/60"
                      }`}
                    >
                      {cat.title}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* STAR Method Button */}
            <motion.button
              onClick={() => setShowSTAR(!showSTAR)}
              whileHover={{ scale: 1.02 }}
              className="w-full mt-4 p-3 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-center"
            >
              <span className="text-xs font-mono text-blue-300">
                {showSTAR ? "▼" : "▶"} STAR METHOD GUIDE
              </span>
            </motion.button>
          </div>

          {/* Questions */}
          <div className="lg:col-span-2">
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>{category.icon}</span>
                  {category.title}
                </h3>
                <span className="text-xs font-mono text-blue-400/60">
                  {answeredCount}/{category.questions.length}
                </span>
              </div>

              <div className="space-y-3">
                {category.questions.map((q) => {
                  const key = `${category.title}-${q}`;
                  return (
                    <label
                      key={key}
                      className="flex items-start gap-3 cursor-pointer group p-2 rounded-lg hover:bg-blue-500/5"
                    >
                      <input
                        type="checkbox"
                        checked={selectedQuestions[key] || false}
                        onChange={() => toggleQuestion(key)}
                        className="mt-0.5 w-4 h-4 rounded border-blue-500/40 bg-transparent accent-blue-500"
                      />
                      <span
                        className={`text-sm ${
                          selectedQuestions[key]
                            ? "line-through text-blue-400/40"
                            : "text-blue-200/80"
                        }`}
                      >
                        {q}
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Progress */}
              <div className="mt-6 pt-4 border-t border-blue-500/10">
                <div className="h-1.5 rounded-full bg-blue-900/40 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${(answeredCount / category.questions.length) * 100}%`,
                    }}
                    transition={{ duration: 0.5 }}
                    className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                  />
                </div>
              </div>
            </motion.div>

            {/* STAR Method */}
            {showSTAR && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-4 p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 backdrop-blur-xl"
              >
                <h3 className="text-sm font-bold text-white mb-4">📝 STAR Method Framework</h3>
                <div className="space-y-4">
                  {starExamples.map((item) => (
                    <div key={item.type} className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/10">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-blue-300">{item.type}</span>
                        <span className="text-[10px] text-blue-400/40">— {item.description}</span>
                      </div>
                      <p className="text-xs text-blue-200/60 italic">{item.example}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
