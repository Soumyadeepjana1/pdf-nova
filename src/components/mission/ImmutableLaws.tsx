"use client";

import { motion } from "framer-motion";

const laws = [
  {
    number: 1,
    title: "You Are the Average of the 5 People You Spend the Most Time With",
    description: "Choose your circle wisely. If you're the smartest person in the room, you're in the wrong room.",
    icon: "👥",
  },
  {
    number: 2,
    title: "Your Habits Shape Your Future",
    description: "Small daily improvements, over time, lead to staggering results. The compound effect is real.",
    icon: "🔄",
  },
  {
    number: 3,
    title: "Discipline Beats Motivation Every Time",
    description: "Motivation is fickle. Discipline is reliable. Build systems, not willpower.",
    icon: "⚡",
  },
  {
    number: 4,
    title: "Your Environment Controls Your Behavior",
    description: "Design your environment for success. Make good habits easy and bad habits hard.",
    icon: "🏗️",
  },
  {
    number: 5,
    title: "Focus on the Process, Not the Outcome",
    description: "Outcomes are byproducts of processes. Fall in love with the boring, repetitive process.",
    icon: "🎯",
  },
  {
    number: 6,
    title: "Rest Is Not Laziness",
    description: "Recovery is essential for growth. You cannot pour from an empty cup.",
    icon: "😴",
  },
  {
    number: 7,
    title: "Comparison Is the Thief of Joy",
    description: "Compare yourself to who you were yesterday, not to who someone else is today.",
    icon: "🛡️",
  },
  {
    number: 8,
    title: "Action Cures Fear",
    description: "The antidote to anxiety is action. Stop thinking and start doing.",
    icon: "🚀",
  },
  {
    number: 9,
    title: "Your Past Does Not Define Your Future",
    description: "Your past mistakes are lessons, not life sentences. Every day is a new opportunity.",
    icon: "🌅",
  },
  {
    number: 10,
    title: "The Best Time to Start Was Yesterday. The Next Best Time Is Now.",
    description: "Stop waiting for the perfect moment. It doesn't exist. Start where you are with what you have.",
    icon: "⏰",
  },
];


export default function ImmutableLaws() {
  return (
    <section id="laws" className="relative py-24 md:py-32 bg-[#0a0e1a] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-blue-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-[150px]" />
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
              📜 CORE DOCTRINE • IMMUTABLE LAWS
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            THE 10 IMMUTABLE
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              LAWS
            </span>
          </h2>
          <p className="text-blue-200/60 font-mono text-sm max-w-2xl mx-auto">
            These laws are non-negotiable. Violate them at your own risk.
          </p>
        </motion.div>

        {/* Laws Cards */}
        <div className="space-y-0 relative">
          {/* Vertical Line */}
          <div className="hidden lg:block absolute left-[52px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500/30 via-cyan-500/30 to-blue-500/30" />

          {laws.map((law, i) => (
            <motion.div
              key={law.number}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative flex items-start gap-6 mb-4 group"
            >
              {/* Number Badge */}
              <div className="relative flex-shrink-0 z-10">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 backdrop-blur-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    {String(law.number).padStart(2, "0")}
                  </span>
                </div>
                {/* Connecting line dot */}
                <div className="hidden lg:block absolute top-1/2 -right-[32px] w-3 h-3 rounded-full bg-blue-500/40 -translate-y-1/2" />
              </div>

              {/* Content */}
              <div className="flex-1 p-4 md:p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl group-hover:bg-blue-500/10 transition-all">
                <div className="flex items-start gap-3">
                  <span className="text-2xl mt-0.5">{law.icon}</span>
                  <div>
                    <h3 className="text-sm md:text-base font-bold text-white mb-2">
                      Law #{law.number}: {law.title}
                    </h3>
                    <p className="text-xs md:text-sm text-blue-200/60 leading-relaxed">
                      {law.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 backdrop-blur-xl">
            <span className="text-yellow-400">⚡</span>
            <span className="text-xs font-mono text-blue-300">
              &ldquo;These laws are your foundation. Build your life on them.&rdquo;
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
