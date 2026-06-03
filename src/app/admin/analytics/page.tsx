"use client";

import { BarChart3, Users, FileText, Sparkles, Clock } from "lucide-react";
import { adminStats } from "@/lib/mock-data";

export default function AdminAnalyticsPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-light flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-light-400" /> Analytics
        </h1>
        <div className="flex gap-2">
          {["7 Days", "30 Days", "90 Days", "1 Year"].map((period, i) => (
            <button
              key={period}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                i === 1 ? "gradient-bg text-white shadow-lg shadow-primary/20" : "glass text-light-400 hover:text-light"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* User Growth Chart */}
      <div className="glass rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-bold text-light mb-6 flex items-center gap-2">
          <Users className="w-5 h-5 text-light-400" /> User Growth
        </h2>
        <div className="space-y-3">
          {adminStats.userGrowth.map((item) => (
            <div key={item.month} className="flex items-center gap-4">
              <span className="text-sm text-light-500 w-8">{item.month}</span>
              <div className="flex-1 h-10 rounded-lg bg-white/[0.03] overflow-hidden relative">
                <div
                  className="h-full rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-end pr-3"
                  style={{ width: `${(item.users / 3000000) * 100}%`, transition: "width 1s ease" }}
                >
                  <span className="text-xs font-bold text-white">{(item.users / 1000000).toFixed(1)}M</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Tool Usage */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-light mb-6 flex items-center gap-2">
            <FileText className="w-5 h-5 text-light-400" /> Tool Usage Distribution
          </h2>
          <div className="space-y-4">
            {adminStats.topTools.map((tool, i) => {
              const colors = ["from-primary to-primary-400", "from-secondary to-secondary-400", "from-accent to-accent-400", "from-success to-success-500", "from-warning to-warning-500"];
              const pct = ((tool.usage / adminStats.topTools.reduce((a, b) => a + b.usage, 0)) * 100).toFixed(1);
              return (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-light-300">{tool.name}</span>
                    <span className="text-xs text-light-500">{pct}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${colors[i]}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Usage */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-light mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-light-400" /> AI Feature Usage
          </h2>
          <div className="space-y-4">
            {[
              { name: "Study Notes Generator", usage: 42 },
              { name: "PDF Summarizer", usage: 28 },
              { name: "Grammar Fixer", usage: 18 },
              { name: "Resume Writer", usage: 8 },
              { name: "Other AI Tools", usage: 4 },
            ].map((item, i) => {
              const colors = ["bg-secondary", "bg-primary", "bg-accent", "bg-success", "bg-light-600"];
              return (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-light-300">{item.name}</span>
                    <span className="text-xs text-light-500">{item.usage}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/[0.06]">
                    <div className={`h-full rounded-full ${colors[i]}`} style={{ width: `${item.usage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Peak Hours */}
      <div className="glass rounded-2xl p-6 mt-6">
        <h2 className="text-lg font-bold text-light mb-6 flex items-center gap-2">
          <Clock className="w-5 h-5 text-light-400" /> Peak Usage Hours (UTC)
        </h2>
        <div className="flex items-end gap-1.5 h-40">
          {[15, 8, 5, 3, 4, 12, 35, 58, 72, 85, 92, 98, 95, 88, 82, 78, 85, 90, 82, 65, 48, 38, 28, 20].map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t-md gradient-bg opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                style={{ height: `${val}%` }}
                title={`${i}:00 — ${val}% load`}
              />
              {i % 4 === 0 && <span className="text-[10px] text-light-600">{i}h</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
