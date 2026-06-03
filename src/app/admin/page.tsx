"use client";

import { Users, DollarSign, TrendingUp, Activity, ArrowUp, ArrowDown } from "lucide-react";
import { adminStats } from "@/lib/mock-data";

export default function AdminDashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-light mb-8">Admin Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Users", value: "2.5M", change: "+12.5%", up: true, icon: Users, color: "primary" },
          { label: "Active Today", value: "45.2K", change: "+8.3%", up: true, icon: Activity, color: "accent" },
          { label: "Revenue (MTD)", value: "$284.5K", change: "+15.2%", up: true, icon: DollarSign, color: "success" },
          { label: "Conversions", value: "1.25M", change: "+5.7%", up: true, icon: TrendingUp, color: "secondary" },
        ].map((kpi, i) => (
          <div key={i} className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-${kpi.color}/10 flex items-center justify-center`}>
                <kpi.icon className={`w-5 h-5 text-${kpi.color === "primary" ? "primary-300" : kpi.color === "success" ? "success" : kpi.color === "accent" ? "accent" : "secondary-300"}`} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-medium ${kpi.up ? "text-success" : "text-danger"}`}>
                {kpi.up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                {kpi.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-light mb-0.5">{kpi.value}</div>
            <p className="text-xs text-light-500">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart Placeholder */}
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-light mb-6">Revenue Growth</h2>
          <div className="space-y-4">
            {adminStats.revenueData.map((item) => (
              <div key={item.month} className="flex items-center gap-4">
                <span className="text-sm text-light-500 w-8">{item.month}</span>
                <div className="flex-1 h-8 rounded-lg bg-white/[0.03] overflow-hidden relative">
                  <div
                    className="h-full rounded-lg gradient-bg-animated flex items-center justify-end pr-3"
                    style={{ width: `${(item.revenue / 300000) * 100}%` }}
                  >
                    <span className="text-xs font-bold text-white">${(item.revenue / 1000).toFixed(0)}K</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Tools */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-light mb-6">Top Tools</h2>
          <div className="space-y-4">
            {adminStats.topTools.map((tool, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary-300">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-light truncate">{tool.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-1.5 rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full gradient-bg"
                        style={{ width: `${(tool.usage / adminStats.topTools[0].usage) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-light-500">{(tool.usage / 1000).toFixed(0)}K</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Users */}
      <div className="glass rounded-2xl p-6 mt-6">
        <h2 className="text-lg font-bold text-light mb-6">Recent Users</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left pb-3 text-xs font-semibold text-light-500 uppercase tracking-wider">User</th>
                <th className="text-left pb-3 text-xs font-semibold text-light-500 uppercase tracking-wider">Plan</th>
                <th className="text-left pb-3 text-xs font-semibold text-light-500 uppercase tracking-wider">Joined</th>
                <th className="text-left pb-3 text-xs font-semibold text-light-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {adminStats.recentUsers.map((user) => (
                <tr key={user.id} className="border-b border-white/[0.04] hover:bg-white/[0.02]">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-xs font-bold text-white">
                        {user.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-light">{user.name}</p>
                        <p className="text-xs text-light-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                      user.plan === "Pro" ? "bg-primary/10 text-primary-300" :
                      user.plan === "Student" ? "bg-accent/10 text-accent" :
                      user.plan === "Team" ? "bg-secondary/10 text-secondary-300" :
                      "bg-white/[0.06] text-light-400"
                    }`}>
                      {user.plan}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-light-400">{user.joined}</td>
                  <td className="py-3">
                    <span className={`flex items-center gap-1.5 text-xs font-medium ${
                      user.status === "active" ? "text-success" : "text-light-500"
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${user.status === "active" ? "bg-success" : "bg-light-600"}`} />
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
