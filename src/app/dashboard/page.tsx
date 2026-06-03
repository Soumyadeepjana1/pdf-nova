"use client";

import Link from "next/link";
import {
  FileText, ArrowRight, Upload, Clock, Star,
  TrendingUp, HardDrive, Cpu, Zap
} from "lucide-react";
import { dashboardStats } from "@/lib/mock-data";
import { tools } from "@/lib/tools-data";
import * as LucideIcons from "lucide-react";

export default function DashboardPage() {
  const icons = LucideIcons as unknown as Record<string, React.ElementType>;

  const favoriteToolsData = tools.filter(t =>
    dashboardStats.favoriteTools.includes(t.slug)
  );

  const storagePercent = (dashboardStats.storageUsed / dashboardStats.storageTotal) * 100;
  const convPercent = (dashboardStats.conversionsToday / dashboardStats.conversionsLimit) * 100;
  const aiPercent = (dashboardStats.aiCreditsUsed / dashboardStats.aiCreditsTotal) * 100;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Welcome Banner */}
      <div className="glass rounded-2xl p-8 mb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-light mb-2">
              Welcome back, <span className="gradient-text">John</span> 👋
            </h1>
            <p className="text-light-400">Here&apos;s what&apos;s happening with your documents today.</p>
          </div>
          <Link
            href="/tools"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-bg text-white text-sm font-semibold btn-glow shadow-lg shadow-primary/25"
          >
            <Upload className="w-4 h-4" />
            New Upload
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {/* Conversions */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-primary-300" />
              </div>
              <span className="text-sm font-medium text-light-400">Conversions</span>
            </div>
            <span className="text-xs text-light-600">Today</span>
          </div>
          <div className="text-2xl font-bold text-light mb-2">
            {dashboardStats.conversionsToday}<span className="text-sm text-light-500 font-normal">/{dashboardStats.conversionsLimit}</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/[0.06]">
            <div className="h-full rounded-full gradient-bg" style={{ width: `${convPercent}%` }} />
          </div>
        </div>

        {/* AI Credits */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-secondary-300" />
              </div>
              <span className="text-sm font-medium text-light-400">AI Credits</span>
            </div>
            <span className="text-xs text-light-600">Today</span>
          </div>
          <div className="text-2xl font-bold text-light mb-2">
            {dashboardStats.aiCreditsUsed}<span className="text-sm text-light-500 font-normal">/{dashboardStats.aiCreditsTotal}</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/[0.06]">
            <div className="h-full rounded-full bg-gradient-to-r from-secondary to-primary" style={{ width: `${aiPercent}%` }} />
          </div>
        </div>

        {/* Storage */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                <HardDrive className="w-4 h-4 text-accent" />
              </div>
              <span className="text-sm font-medium text-light-400">Storage</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-light mb-2">
            {dashboardStats.storageUsed} GB<span className="text-sm text-light-500 font-normal">/{dashboardStats.storageTotal} GB</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/[0.06]">
            <div className="h-full rounded-full bg-gradient-to-r from-accent to-primary" style={{ width: `${storagePercent}%` }} />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Files */}
        <div className="lg:col-span-2">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-light flex items-center gap-2">
                <Clock className="w-5 h-5 text-light-400" />
                Recent Files
              </h2>
              <Link href="/dashboard/files" className="text-xs text-primary-300 hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2">
              {dashboardStats.recentFiles.map((file) => (
                <div key={file.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/[0.03] transition-all group cursor-pointer">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    file.type === "pdf" ? "bg-red-500/10" : file.type === "docx" ? "bg-blue-500/10" : file.type === "pptx" ? "bg-orange-500/10" : "bg-green-500/10"
                  }`}>
                    <FileText className={`w-5 h-5 ${
                      file.type === "pdf" ? "text-red-400" : file.type === "docx" ? "text-blue-400" : file.type === "pptx" ? "text-orange-400" : "text-green-400"
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-light truncate group-hover:text-primary-200 transition-colors">{file.name}</p>
                    <p className="text-xs text-light-500">{file.size} • {file.tool}</p>
                  </div>
                  <span className="text-xs text-light-600 shrink-0">{file.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Access Tools */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-lg font-bold text-light flex items-center gap-2 mb-5">
              <Star className="w-5 h-5 text-yellow-400" />
              Favorite Tools
            </h2>
            <div className="space-y-2">
              {favoriteToolsData.map((tool) => {
                const ToolIcon = icons[tool.icon] || FileText;
                return (
                  <Link
                    key={tool.id}
                    href={`/tools/${tool.category}/${tool.slug}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${tool.color}15` }}>
                      <ToolIcon className="w-4 h-4" style={{ color: tool.color }} />
                    </div>
                    <span className="text-sm font-medium text-light-300 group-hover:text-light">{tool.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Activity */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-lg font-bold text-light flex items-center gap-2 mb-5">
              <Zap className="w-5 h-5 text-accent" />
              Activity
            </h2>
            <div className="space-y-4">
              {dashboardStats.activityLog.map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <div>
                    <p className="text-sm text-light-300">
                      <span className="font-medium">{activity.action}</span> {activity.file}
                    </p>
                    <p className="text-xs text-light-600">{activity.tool} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
