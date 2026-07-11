"use client";

import { motion } from "framer-motion";

const principles = [
  {
    title: "Systems Over Motivation",
    description: "Motivation fades. Systems endure. Design your environment so the right action is the easiest action. Your discipline is a reflection of your architecture.",
    icon: "⚙️",
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Execution Over Planning",
    description: "A good plan executed today beats a perfect plan tomorrow. Stop optimizing things that haven't started yet. Momentum beats perfection every time.",
    icon: "🎯",
    color: "from-green-500 to-emerald-400",
  },
  {
    title: "Identity Shift",
    description: "You don't just want results. You want to become the person who gets those results. Every action is a vote for the identity you're building.",
    icon: "🦋",
    color: "from-purple-500 to-pink-400",
  },
  {
    title: "Outcome Obsession",
    description: "Fall in love with the outcome, not the process. The daily grind is just the price of admission. Keep your eyes on where you're going.",
    icon: "👁️",
    color: "from-orange-500 to-yellow-400",
  },
  {
    title: "No Zero Days",
    description: "Every single day, do at least one thing that moves you toward your goal. Never let a day pass where you haven't added a brick to the cathedral.",
    icon: "🔥",
    color: "from-red-500 to-rose-400",
  },
];

export default function MindsetSection() {
  return (
    <section id="mindset" className="relative py-24 md:py-32 bg-[#0d1225] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-80 h-80 bg-yellow-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-red-500/5 rounded-full blur-[120px]" />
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
              🧠 MENTAL FRAMEWORK • OPERATING SYSTEM
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            MINDSET OPERATING
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              SYSTEM v2.0
            </span>
          </h2>
          <p className="text-blue-200/60 font-mono text-sm max-w-2xl mx-auto">
            Your mindset is the OS. Everything else is just an application running on it.
          </p>
        </motion.div>

        {/* Principles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((principle, i) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`p-6 rounded-2xl bg-gradient-to-br ${principle.color}/10 border border-blue-500/20 backdrop-blur-xl group relative overflow-hidden ${
                i === 0 ? "lg:col-span-2" : ""
              }`}
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{principle.icon}</span>
                  <h3 className="text-lg font-bold text-white">{principle.title}</h3>
                </div>
                <p className="text-sm text-blue-200/70 leading-relaxed">{principle.description}</p>

                {/* Bottom accent */}
                <div className={`mt-6 h-1 rounded-full bg-gradient-to-r ${principle.color} w-0 group-hover:w-full transition-all duration-500`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-block p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 backdrop-blur-xl max-w-3xl">
            <p className="text-lg md:text-xl text-blue-200/80 font-mono italic mb-4">
              &ldquo;The chains of habit are too weak to be felt until they are too strong to be broken.&rdquo;
            </p>
            <span className="text-xs font-mono text-blue-400/40">— Samuel Johnson</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
