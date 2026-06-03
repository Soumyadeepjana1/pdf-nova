"use client";

import { useState } from "react";
import { Users, Search, ChevronLeft, ChevronRight, Shield, Ban, Mail } from "lucide-react";
import { adminStats } from "@/lib/mock-data";

const allUsers = [
  ...adminStats.recentUsers,
  { id: "6", name: "Eva Martin", email: "eva@company.com", plan: "Pro", joined: "May 25, 2025", status: "active" },
  { id: "7", name: "Tom Lee", email: "tom@school.edu", plan: "Free", joined: "May 24, 2025", status: "active" },
  { id: "8", name: "Nina Park", email: "nina@email.com", plan: "Student", joined: "May 23, 2025", status: "inactive" },
  { id: "9", name: "Oscar Cruz", email: "oscar@univ.edu", plan: "Student", joined: "May 22, 2025", status: "active" },
  { id: "10", name: "Lily Wang", email: "lily@tech.com", plan: "Team", joined: "May 21, 2025", status: "active" },
];

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPlan, setFilterPlan] = useState("all");

  const filtered = allUsers.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchPlan = filterPlan === "all" || u.plan.toLowerCase() === filterPlan;
    return matchSearch && matchPlan;
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-light flex items-center gap-2">
          <Users className="w-6 h-6 text-light-400" /> User Management
        </h1>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-light-600" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl glass border border-white/10 text-sm text-light placeholder:text-light-600 focus:outline-none focus:border-primary/40 w-56"
            />
          </div>
          <select
            value={filterPlan}
            onChange={(e) => setFilterPlan(e.target.value)}
            className="px-4 py-2 rounded-xl glass border border-white/10 text-sm text-light bg-transparent focus:outline-none focus:border-primary/40"
          >
            <option value="all" className="bg-dark">All Plans</option>
            <option value="free" className="bg-dark">Free</option>
            <option value="student" className="bg-dark">Student</option>
            <option value="pro" className="bg-dark">Pro</option>
            <option value="team" className="bg-dark">Team</option>
          </select>
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              <th className="text-left p-4 text-xs font-semibold text-light-500 uppercase tracking-wider">User</th>
              <th className="text-left p-4 text-xs font-semibold text-light-500 uppercase tracking-wider">Plan</th>
              <th className="text-left p-4 text-xs font-semibold text-light-500 uppercase tracking-wider hidden md:table-cell">Joined</th>
              <th className="text-left p-4 text-xs font-semibold text-light-500 uppercase tracking-wider">Status</th>
              <th className="text-right p-4 text-xs font-semibold text-light-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-all">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-xs font-bold text-white shrink-0">
                      {user.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-light truncate">{user.name}</p>
                      <p className="text-xs text-light-500 truncate">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    user.plan === "Pro" ? "bg-primary/10 text-primary-300" :
                    user.plan === "Student" ? "bg-accent/10 text-accent" :
                    user.plan === "Team" ? "bg-secondary/10 text-secondary-300" :
                    "bg-white/[0.06] text-light-400"
                  }`}>
                    {user.plan}
                  </span>
                </td>
                <td className="p-4 text-sm text-light-400 hidden md:table-cell">{user.joined}</td>
                <td className="p-4">
                  <span className={`flex items-center gap-1.5 text-xs font-medium ${user.status === "active" ? "text-success" : "text-light-500"}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${user.status === "active" ? "bg-success" : "bg-light-600"}`} />
                    {user.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1 justify-end">
                    <button className="p-1.5 rounded-lg hover:bg-white/[0.06] text-light-500 hover:text-light" title="Email user"><Mail className="w-3.5 h-3.5" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-white/[0.06] text-light-500 hover:text-light" title="Manage role"><Shield className="w-3.5 h-3.5" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-danger/10 text-light-500 hover:text-danger" title="Ban user"><Ban className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-white/[0.06]">
          <p className="text-xs text-light-500">Showing {filtered.length} of {allUsers.length} users</p>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg glass border border-white/10 text-light-500 hover:text-light disabled:opacity-30"><ChevronLeft className="w-4 h-4" /></button>
            <span className="px-3 py-1 rounded-lg gradient-bg text-white text-xs font-bold">1</span>
            <button className="px-3 py-1 rounded-lg glass text-xs text-light-500 hover:text-light">2</button>
            <button className="p-2 rounded-lg glass border border-white/10 text-light-500 hover:text-light"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
