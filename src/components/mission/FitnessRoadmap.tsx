"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface FitnessDay {
  day: string;
  focus: string;
  exercises: string[];
}

const gymSplit: FitnessDay[] = [
  { day: "Monday", focus: "Push Day (Chest, Shoulders, Triceps)", exercises: ["Bench Press 4x10", "Overhead Press 4x10", "Incline Dumbbell Press 3x12", "Lateral Raises 4x15", "Tricep Pushdowns 4x12"] },
  { day: "Tuesday", focus: "Pull Day (Back, Biceps)", exercises: ["Deadlifts 4x8", "Pull-ups 4x8", "Barbell Rows 4x10", "Face Pulls 3x15", "Bicep Curls 4x12"] },
  { day: "Wednesday", focus: "Leg Day", exercises: ["Squats 4x10", "Romanian Deadlifts 4x10", "Leg Press 3x12", "Walking Lunges 3x12", "Calf Raises 4x15"] },
  { day: "Thursday", focus: "Push Day (Chest, Shoulders, Triceps)", exercises: ["Incline Bench 4x10", "Dumbbell Shoulder Press 4x10", "Cable Flys 3x12", "Front Raises 3x15", "Skull Crushers 4x12"] },
  { day: "Friday", focus: "Pull Day (Back, Biceps)", exercises: ["T-Bar Rows 4x10", "Lat Pulldowns 4x12", "Seated Cable Rows 3x12", "Rear Delt Flys 3x15", "Hammer Curls 4x12"] },
  { day: "Saturday", focus: "Leg Day + Cardio", exercises: ["Front Squats 4x8", "Bulgarian Split Squats 3x10", "Leg Extensions 3x12", "Hamstring Curls 3x12", "20min HIIT Cardio"] },
  { day: "Sunday", focus: "Active Recovery", exercises: ["Light Walk 30min", "Stretching 20min", "Foam Rolling 15min", "Core Workout 15min"] },
];

export default function FitnessRoadmap() {
  const [activeDay, setActiveDay] = useState(0);
  const [water, setWater] = useState(0);
  const [sleepHrs, setSleepHrs] = useState(7.5);
  const [workouts, setWorkouts] = useState<Record<string, boolean>>({});

  const toggleWorkout = (key: string) => {
    setWorkouts((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem("mission_fitness", JSON.stringify(next));
      return next;
    });
  };

  return (
    <section id="fitness" className="relative py-24 md:py-32 bg-[#0a0e1a] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-[120px]" />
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
              💪 FITNESS & GLOW-UP • ROADMAP
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            FITNESS & GLOW-UP
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              ROADMAP
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Gym Split */}
          <div className="lg:col-span-2">
            <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl">
              <h3 className="text-sm font-bold text-white mb-4">🏋️ GYM SPLIT</h3>

              {/* Day Navigation */}
              <div className="flex flex-wrap gap-2 mb-6">
                {gymSplit.map((day, i) => (
                  <button
                    key={day.day}
                    onClick={() => setActiveDay(i)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      activeDay === i
                        ? "bg-blue-500/20 text-blue-300 border border-blue-500/40"
                        : "bg-blue-500/5 text-blue-400/60 border border-blue-500/10"
                    }`}
                  >
                    {day.day.slice(0, 3)}
                  </button>
                ))}
              </div>

              {/* Active Day */}
              <motion.div
                key={activeDay}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="mb-4">
                  <span className="text-blue-400/60 text-xs font-mono">{gymSplit[activeDay].day}</span>
                  <h4 className="text-white font-bold">{gymSplit[activeDay].focus}</h4>
                </div>
                <div className="space-y-2">
                  {gymSplit[activeDay].exercises.map((ex) => {
                    const key = `fitness-${activeDay}-${ex}`;
                    return (
                      <label
                        key={key}
                        className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-blue-500/5"
                      >
                        <input
                          type="checkbox"
                          checked={workouts[key] || false}
                          onChange={() => toggleWorkout(key)}
                          className="w-4 h-4 rounded border-blue-500/40 bg-transparent accent-blue-500"
                        />
                        <span
                          className={`text-sm font-mono ${
                            workouts[key] ? "line-through text-blue-400/40" : "text-blue-200/80"
                          }`}
                        >
                          {ex}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Tracking Sidebar */}
          <div className="space-y-6">
            {/* Water Intake */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
            >
              <h3 className="text-sm font-bold text-white mb-4">💧 WATER INTAKE</h3>
              <div className="text-center">
                <div className="text-3xl font-black text-blue-400">{water}L</div>
                <div className="text-xs font-mono text-blue-400/40">/ 3L target</div>
              </div>
              <div className="mt-4 h-2 rounded-full bg-blue-900/40 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(water / 3) * 100}%` }}
                  viewport={{ once: true }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                />
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => setWater(Math.max(0, water - 0.25))}
                  className="flex-1 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400/60 hover:bg-blue-500/20"
                >
                  −0.25L
                </button>
                <button
                  onClick={() => setWater(Math.min(3, water + 0.25))}
                  className="flex-1 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400/60 hover:bg-blue-500/20"
                >
                  +0.25L
                </button>
              </div>
            </motion.div>

            {/* Sleep Tracking */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
            >
              <h3 className="text-sm font-bold text-white mb-4">🌙 SLEEP TRACKING</h3>
              <div className="text-center">
                <div className="text-3xl font-black text-purple-400">{sleepHrs}h</div>
                <div className="text-xs font-mono text-blue-400/40">/ 8h target</div>
              </div>
              <div className="mt-4 h-2 rounded-full bg-blue-900/40 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(sleepHrs / 8) * 100}%` }}
                  viewport={{ once: true }}
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-400"
                />
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => setSleepHrs(Math.max(4, sleepHrs - 0.5))}
                  className="flex-1 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400/60 hover:bg-blue-500/20"
                >
                  −0.5h
                </button>
                <button
                  onClick={() => setSleepHrs(Math.min(10, sleepHrs + 0.5))}
                  className="flex-1 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400/60 hover:bg-blue-500/20"
                >
                  +0.5h
                </button>
              </div>
            </motion.div>

            {/* Body Tracking */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl"
            >
              <h3 className="text-sm font-bold text-white mb-4">📊 BODY METRICS</h3>
              <div className="space-y-3">
                {[
                  { label: "Workouts/Week", value: "5/6" },
                  { label: "Skin Care", value: "Morning + Night" },
                  { label: "Hair Care", value: "2x/Week" },
                  { label: "Steps", value: "8,432" },
                ].map((metric) => (
                  <div key={metric.label} className="flex justify-between items-center">
                    <span className="text-xs text-blue-400/60">{metric.label}</span>
                    <span className="text-xs font-mono text-blue-200/80">{metric.value}</span>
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
