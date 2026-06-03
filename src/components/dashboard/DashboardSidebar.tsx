"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FolderOpen, Star, Settings,
  LogOut, ChevronLeft, ChevronRight, CreditCard, History
} from "lucide-react";
import { useState } from "react";

const sidebarLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Files", href: "/dashboard/files", icon: FolderOpen },
  { name: "Favorites", href: "/dashboard/favorites", icon: Star },
  { name: "Activity", href: "/dashboard/activity", icon: History },
  { name: "Subscription", href: "/dashboard/subscription", icon: CreditCard },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden md:flex flex-col h-[calc(100vh-5rem)] sticky top-20 glass border-r border-white/[0.06] transition-all duration-300 ${
        collapsed ? "w-[72px]" : "w-64"
      }`}
    >
      {/* User */}
      <div className={`p-4 border-b border-white/[0.06] ${collapsed ? "items-center" : ""}`}>
        <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
          <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-sm font-bold text-white shrink-0">
            JD
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-semibold text-light truncate">John Doe</p>
              <p className="text-xs text-light-500 truncate">Student Plan</p>
            </div>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-primary/10 text-primary-300 border border-primary/20"
                  : "text-light-400 hover:text-light hover:bg-white/[0.04]"
              } ${collapsed ? "justify-center px-0" : ""}`}
              title={collapsed ? link.name : undefined}
            >
              <link.icon className="w-[18px] h-[18px] shrink-0" />
              {!collapsed && link.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/[0.06] space-y-1">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-light-500 hover:text-light hover:bg-white/[0.04] transition-all w-full ${collapsed ? "justify-center px-0" : ""}`}
        >
          {collapsed ? <ChevronRight className="w-[18px] h-[18px]" /> : <><ChevronLeft className="w-[18px] h-[18px]" /> Collapse</>}
        </button>
        <Link
          href="/"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-light-500 hover:text-danger hover:bg-danger/5 transition-all ${collapsed ? "justify-center px-0" : ""}`}
        >
          <LogOut className="w-[18px] h-[18px]" />
          {!collapsed && "Log Out"}
        </Link>
      </div>
    </aside>
  );
}
