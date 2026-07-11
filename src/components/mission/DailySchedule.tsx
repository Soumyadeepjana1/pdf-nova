"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface ScheduleItem {
  time: string;
  label: string;
  emoji: string;
  duration: string;
  type: "work" | "rest" | "sleep" | "ritual" | "gym" | "study";
  intensity: number; // 1-5
}

const schedule: ScheduleItem[] = [
  { time: "5:30 AM", label: "Wake Up", emoji: "⏰", duration: "—", type: "ritual", intensity: 1 },
  { time: "5:35 AM", label: "Morning Ritual", emoji: "🧘", duration: "15 min", type: "ritual", intensity: 1 },
  { time: "5:50 AM", label: "Aptitude & Subject Revision", emoji: "📚", duration: "1.5 hrs", type: "study", intensity: 3 },
  { time: "7:20 AM", label: "Breakfast", emoji: "🥗", duration: "30 min", type: "rest", intensity: 1 },
  { time: "7:50 AM", label: "Deep Work 1", emoji: "⚡", duration: "1.5 hrs", type: "work", intensity: 5 },
  { time: "9:20 AM", label: "College", emoji: "🏛️", duration: "7 hrs", type: "work", intensity: 3 },
  { time: "4:30 PM", label: "Recovery", emoji: "☕", duration: "30 min", type: "rest", intensity: 1 },
  { time: "5:00 PM", label: "Gym", emoji: "💪", duration: "1.5 hrs", type: "gym", intensity: 5 },
  { time: "6:30 PM", label: "Recovery", emoji: "🚿", duration: "45 min", type: "rest", intensity: 1 },
  { time: "7:15 PM", label: "Deep Work 2", emoji: "🔥", duration: "2.5 hrs", type: "work", intensity: 5 },
  { time: "9:45 PM", label: "Deep Work 3", emoji: "💡", duration: "1 hr", type: "study", intensity: 4 },
  { time: "10:45 PM", label: "Wind Down", emoji: "📖", duration: "45 min", type: "rest", intensity: 1 },
  { time: "11:30 PM", label: "Sleep", emoji: "🌙", duration: "6 hrs", type: "sleep", intensity: 1 },
];

const typeColors: Record<string, string> = {
  work: "border-blue-500/50 bg-blue-500/10",
  study: "border-cyan-500/50 bg-cyan-500/10",
  rest: "border-green-500/50 bg-green-500/10",
  ritual: "border-purple-500/50 bg-purple-500/10",
  gym: "border-orange-500/50 bg-orange-500/10",
  sleep: "border-indigo-500/50 bg-indigo-500/10",
};

const typeDots: Record<string, string> = {
  work: "bg-blue-400",
  study: "bg-cyan-400",
  rest: "bg-green-400",
  ritual: "bg-purple-400",
  gym: "bg-orange-400",
  sleep: "bg-indigo-400",
};

export default function DailySchedule() {
  const [currentTime, setCurrentTime] = useState("");
  const [completedTasks, setCompletedTasks] = useState(0);
  const [trackedTasks, setTrackedTasks] = useState<Record<string, boolean>>({});
  const [productivity, setProductivity] = useState(0);

  useEffect(() => {
    const now = new Date();
    const hours = now.getHours();
    const mins = now.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    const h = hours % 12 || 12;
    setCurrentTime(`${h}:${String(mins).padStart(2, "0")} ${ampm}`);

    // Calculate productivity based on time of day
    const totalStudyMins = 8 * 60; // 8 hours target
    const elapsedMins = (hours - 5) * 60 + mins; // from 5:30 AM
    const expectedProgress = Math.min(elapsedMins / totalStudyMins, 1);
    setProductivity(Math.round(expectedProgress * 100));
  }, []);

  const toggleTask = (label: string) => {
    setTrackedTasks((prev) => {
      const next = { ...prev, [label]: !prev[label] };
      const completed = Object.values(next).filter(Boolean).length;
      setCompletedTasks(completed);
      localStorage.setItem("mission_daily_tasks", JSON.stringify(next));
      return next;
    });
  };

  const getActiveStatus = (item: ScheduleItem): "past" | "current" | "future" => {
    const [h, m] = item.time.replace(/(AM|PM)/, "").trim().split(":").map(Number);
    const isPM = item.time.includes("PM") && h !== 12;
    const isAM = item.time.includes("AM") && h === 12;
    let itemMinutes = (isPM ? h + 12 : isAM ? 0 : h) * 60 + m;

    // Fix 12 AM = 0, 12 PM = 12
    if (item.time.includes("AM") && h === 12) itemMinutes = m;
    if (item.time.includes("PM") && h !== 12) itemMinutes = (h + 12) * 60 + m;

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    if (currentMinutes > itemMinutes + 60) return "past";
    if (currentMinutes >= itemMinutes && currentMinutes <= itemMinutes + 60) return "current";
    return "future";
  };

  return (
    <section id="schedule" className="relative py-24 md:py-32 bg-[#0d1225] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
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
              ⏱️ DAILY OPERATIONS • SCHEDULE
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            DAILY OPERATIONS
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              SCHEDULE
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-[60px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500/40 via-cyan-500/40 to-blue-500/40" />

              <div className="space-y-2">
                {schedule.map((item, i) => {
                  const status = getActiveStatus(item);
                  return (
                    <motion.div
                      key={item.time}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className={`relative flex items-start gap-4 p-3 rounded-xl transition-all cursor-pointer ${
                        status === "current"
                          ? "bg-blue-500/10 border border-blue-500/30"
                          : status === "past"
                          ? "bg-blue-500/5 border border-blue-500/10 opacity-60"
                          : "bg-blue-500/3 border border-blue-500/10 hover:bg-blue-500/8"
                      }`}
                      onClick={() => toggleTask(item.label)}
                    >
                      {/* Timeline dot */}
                      <div className="relative flex-shrink-0 w-12 text-center">
                        <span
                          className={`text-[10px] font-mono ${
                            status === "current" ? "text-blue-300" : "text-blue-500/60"
                          }`}
                        >
                          {item.time}
                        </span>
                        <div
                          className={`absolute -right-2 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${
                            typeDots[item.type]
                          } ${
                            status === "current" ? "ring-2 ring-blue-400/30 animate-pulse" : ""
                          }`}
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{item.emoji}</span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-sm font-semibold ${
                                  trackedTasks[item.label]
                                    ? "line-through text-blue-400/50"
                                    : "text-white"
                                }`}
                              >
                                {item.label}
                              </span>
                              <span className="text-[10px] font-mono text-blue-400/40">
                                {item.duration}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Task Checkbox */}
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-4 h-4 rounded border ${
                              trackedTasks[item.label]
                                ? "bg-blue-500 border-blue-500"
                                : "border-blue-500/30"
                            } flex items-center justify-center transition-all`}
                          >
                            {trackedTasks[item.label] && (
                              <span className="text-white text-[10px]">✓</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-6">
            {/* Current Time */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl text-center"
            >
              <div className="text-xs font-mono text-blue-400/60 mb-2">CURRENT TIME</div>
              <div className="text-3xl font-black text-white font-mono">{currentTime}</div>
              <div className="mt-4 text-xs font-mono text-blue-400/40">SYNCED WITH MISSION TIME</div>
            </motion.div>

            {/* Productivity Tracker */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
            >
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-green-400">📊</span> DAILY PRODUCTIVITY
              </h3>
              <div className="text-center mb-4">
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  {productivity}%
                  <div className="text-xs font-mono text-blue-400/40 mt-1">PROGRESS</div>
                </div>
              </div>
              <div className="h-2 rounded-full bg-blue-900/40 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${productivity}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                />
              </div>
            </motion.div>

            {/* Completed Tasks */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
            >
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-yellow-400">✅</span> COMPLETED TASKS
              </h3>
              <div className="flex items-center justify-center gap-3">
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                  {completedTasks}
                </div>
                <div className="text-xs font-mono text-blue-400/40">/ {schedule.length} TASKS</div>
              </div>
            </motion.div>

            {/* Type Legend */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-sm"
            >
              <div className="text-xs font-mono text-blue-400/60 mb-3">ACTIVITY TYPE</div>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(typeColors).map((type) => (
                  <div key={type} className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${typeDots[type]}`} />
                    <span className="text-[10px] font-mono text-blue-300/60 capitalize">
                      {type}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
