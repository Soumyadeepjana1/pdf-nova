"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface MonthData {
  month: number;
  title: string;
  focus: string[];
  dailyTasks: string[];
  weeklyGoals: string[];
  monthlyTarget: string;
  color: string;
}

const months: MonthData[] = [
  {
    month: 1,
    title: "Foundation",
    focus: ["Reading Aloud", "Vocabulary Building", "Grammar Basics"],
    dailyTasks: [
      "Read 1 article aloud for 15 min",
      "Learn 10 new vocabulary words",
      "Write 5 sentences using new words",
    ],
    weeklyGoals: ["Complete 1 book chapter", "Master 50 words", "Basic grammar exercises"],
    monthlyTarget: "Build reading fluency and 200+ vocabulary words",
    color: "from-blue-500 to-cyan-400",
  },
  {
    month: 2,
    title: "Active Learning",
    focus: ["Shadowing Practice", "Speaking Practice", "Listening Comprehension"],
    dailyTasks: [
      "Shadow 10 min of native speech",
      "Record & analyze 2 min speech",
      "Listen to 15 min podcast",
    ],
    weeklyGoals: ["Shadow 3 videos", "5 recorded speeches", "Transcribe 1 podcast"],
    monthlyTarget: "Improve pronunciation and listening comprehension",
    color: "from-cyan-500 to-blue-400",
  },
  {
    month: 3,
    title: "Conversation",
    focus: ["Daily Conversation", "Storytelling", "Pronunciation"],
    dailyTasks: [
      "15 min conversation practice",
      "Tell 1 story without notes",
      "Practice difficult sounds",
    ],
    weeklyGoals: ["3 conversation sessions", "Record 2 stories", "Perfect 10 pronunciations"],
    monthlyTarget: "Hold 5-min conversations comfortably",
    color: "from-green-500 to-emerald-400",
  },
  {
    month: 4,
    title: "Professional",
    focus: ["Interview Communication", "Group Discussion", "Presentation Skills"],
    dailyTasks: [
      "Practice interview Q&A",
      "Participate in group discussion",
      "Prepare 1 presentation",
    ],
    weeklyGoals: ["Mock interview practice", "3 group discussions", "1 presentation"],
    monthlyTarget: "Confident professional communication",
    color: "from-purple-500 to-pink-400",
  },
  {
    month: 5,
    title: "Corporate",
    focus: ["Professional Communication", "Email Writing", "LinkedIn Communication"],
    dailyTasks: [
      "Write 1 professional email",
      "Read industry articles",
      "Engage on LinkedIn",
    ],
    weeklyGoals: ["5 professional emails", "Network with 3 pros", "LinkedIn content strategy"],
    monthlyTarget: "Master professional written communication",
    color: "from-orange-500 to-yellow-400",
  },
  {
    month: 6,
    title: "Mastery",
    focus: ["Mock Interviews", "Technical Communication", "Public Speaking"],
    dailyTasks: [
      "Full mock interview",
      "Explain technical concepts",
      "Speak on a topic for 5 min",
    ],
    weeklyGoals: ["2 mock interviews", "Technical presentations", "Feedback integration"],
    monthlyTarget: "Interview-ready communication skills",
    color: "from-red-500 to-rose-400",
  },
];

export default function EnglishRoadmap() {
  const [activeMonth, setActiveMonth] = useState(0);
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  const toggleProgress = (key: string) => {
    setProgress((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem("mission_english_progress", JSON.stringify(next));
      return next;
    });
  };

  const month = months[activeMonth];
  const completedCount = month.dailyTasks.filter((t) => progress[`month-${month.month}-${t}`]).length;
  const totalCount = month.dailyTasks.length;
  const monthPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <section id="english" className="relative py-24 md:py-32 bg-[#0d1225] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]" />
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
              🗣️ COMMUNICATIONS • ROADMAP
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            ENGLISH SPEAKING
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              ROADMAP
            </span>
          </h2>
          <p className="text-blue-200/60 font-mono text-sm max-w-2xl mx-auto">
            6-month transformation from foundation to interview-ready
          </p>
        </motion.div>

        {/* Month Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {months.map((m, i) => (
            <motion.button
              key={m.month}
              onClick={() => setActiveMonth(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 py-2 rounded-lg text-xs font-mono transition-all ${
                activeMonth === i
                  ? `bg-gradient-to-r ${m.color} text-white`
                  : "bg-blue-500/5 border border-blue-500/20 text-blue-400/60 hover:bg-blue-500/10"
              }`}
            >
              Month {m.month}
            </motion.button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Focus & Tasks */}
          <motion.div
            key={month.month}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 md:p-8 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">
                Month {month.month}:{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  {month.title}
                </span>
              </h3>
              <div className="text-right">
                <div className="text-lg font-bold text-white">{monthPercent}%</div>
                <div className="text-[10px] font-mono text-blue-400/40">DONE</div>
              </div>
            </div>

            {/* Focus Areas */}
            <div className="flex flex-wrap gap-2 mb-6">
              {month.focus.map((f) => (
                <span
                  key={f}
                  className="text-xs px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300"
                >
                  🎯 {f}
                </span>
              ))}
            </div>

            {/* Daily Tasks */}
            <h4 className="text-sm font-bold text-white mb-3">📋 Daily Tasks</h4>
            <div className="space-y-3 mb-6">
              {month.dailyTasks.map((task) => {
                const key = `month-${month.month}-${task}`;
                return (
                  <label
                    key={key}
                    className="flex items-start gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={progress[key] || false}
                      onChange={() => toggleProgress(key)}
                      className="mt-0.5 w-4 h-4 rounded border-blue-500/40 bg-transparent accent-blue-500"
                    />
                    <span
                      className={`text-sm font-mono ${
                        progress[key] ? "line-through text-blue-400/40" : "text-blue-200/80"
                      }`}
                    >
                      {task}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="h-2 rounded-full bg-blue-900/40 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${monthPercent}%` }}
                transition={{ duration: 1 }}
                className={`h-full rounded-full bg-gradient-to-r ${month.color}`}
              />
            </div>
          </motion.div>

          {/* Weekly Goals & Monthly Target */}
          <motion.div
            key={month.month + "-right"}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Weekly Goals */}
            <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-yellow-400">🏆</span> WEEKLY GOALS
              </h3>
              <div className="space-y-4">
                {month.weeklyGoals.map((goal, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs text-blue-300">{i + 1}</span>
                    </div>
                    <span className="text-sm text-blue-200/70">{goal}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Target */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 backdrop-blur-xl">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <span className="text-blue-400">🎯</span> MONTHLY TARGET
              </h3>
              <p className="text-blue-200/80 font-mono text-sm leading-relaxed">
                {month.monthlyTarget}
              </p>

              {/* Overall Progress */}
              <div className="mt-6">
                <div className="flex justify-between text-xs font-mono text-blue-400/60 mb-2">
                  <span>MONTHLY PROGRESS</span>
                  <span>{monthPercent}%</span>
                </div>
                <div className="h-2 rounded-full bg-blue-900/40 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${monthPercent}%` }}
                    transition={{ duration: 1.5 }}
                    className={`h-full rounded-full bg-gradient-to-r ${month.color}`}
                  />
                </div>
              </div>
            </div>

            {/* Overall Journey */}
            <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-sm">
              <h3 className="text-xs font-mono text-blue-400/60 mb-3">JOURNEY PROGRESS</h3>
              <div className="flex gap-1.5">
                {months.map((m, i) => (
                  <div
                    key={m.month}
                    className={`flex-1 h-2 rounded-full ${
                      i <= activeMonth ? `bg-gradient-to-r ${m.color}` : "bg-blue-900/40"
                    } ${i === activeMonth ? "animate-pulse" : ""}`}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-[10px] font-mono text-blue-400/40">Start</span>
                <span className="text-[10px] font-mono text-blue-400/40">Fluent</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
