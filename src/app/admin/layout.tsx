"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, BarChart3, Wrench, ChevronLeft
} from "lucide-react";

const adminLinks = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="pt-20 flex min-h-screen">
      <aside className="hidden md:flex flex-col w-64 h-[calc(100vh-5rem)] sticky top-20 glass border-r border-white/[0.06]">
        <div className="p-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-danger/10 flex items-center justify-center">
              <Wrench className="w-5 h-5 text-danger" />
            </div>
            <div>
              <p className="text-sm font-bold text-light">Admin Panel</p>
              <p className="text-xs text-light-500">PDF Nova</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {adminLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive ? "bg-primary/10 text-primary-300 border border-primary/20" : "text-light-400 hover:text-light hover:bg-white/[0.04]"
                }`}
              >
                <link.icon className="w-[18px] h-[18px]" />
                {link.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-white/[0.06]">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-light-400 hover:text-light hover:bg-white/[0.04] transition-all">
            <ChevronLeft className="w-[18px] h-[18px]" /> Back to Dashboard
          </Link>
        </div>
      </aside>
      <div className="flex-1 p-6 md:p-8 overflow-auto">{children}</div>
    </div>
  );
}
