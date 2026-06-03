"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText, Sparkles, GraduationCap, Wrench, Menu, X, ChevronDown,
  LogIn, UserPlus, LayoutDashboard, Zap
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  {
    name: "Tools",
    href: "/tools",
    children: [
      { name: "PDF Tools", href: "/tools?category=pdf", icon: FileText, desc: "Convert, edit, merge & more" },
      { name: "AI Tools", href: "/tools?category=ai", icon: Sparkles, desc: "AI-powered productivity" },
      { name: "Student Tools", href: "/tools?category=student", icon: GraduationCap, desc: "Academic essentials" },
      { name: "Utility Tools", href: "/tools?category=utility", icon: Wrench, desc: "Everyday utilities" },
    ],
  },
  { name: "Pricing", href: "/pricing" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-dark-500/80 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 rounded-xl gradient-bg flex items-center justify-center shadow-neon group-hover:shadow-neon-lg transition-shadow duration-300">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">
              <span className="text-light">PDF</span>
              <span className="gradient-text ml-1">Nova</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    pathname === link.href
                      ? "text-primary-300 bg-primary/10"
                      : "text-light-400 hover:text-light hover:bg-white/[0.04]"
                  }`}
                >
                  {link.name}
                  {link.children && <ChevronDown className="w-3.5 h-3.5 opacity-50" />}
                </Link>

                {/* Mega Menu Dropdown */}
                {link.children && activeDropdown === link.name && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 animate-fade-in">
                    <div className="glass-strong rounded-2xl p-3 min-w-[320px] shadow-2xl shadow-black/40">
                      <div className="grid gap-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.06] transition-all duration-200 group/item"
                          >
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover/item:bg-primary/20 transition-colors">
                              <child.icon className="w-5 h-5 text-primary-300" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-light">{child.name}</p>
                              <p className="text-xs text-light-500">{child.desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="border-t border-white/[0.06] mt-2 pt-2">
                        <Link
                          href="/tools"
                          className="flex items-center justify-center gap-2 p-2.5 rounded-xl text-sm text-primary-300 hover:bg-primary/10 transition-colors"
                        >
                          View All 60+ Tools →
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-light-400 hover:text-light rounded-lg hover:bg-white/[0.04] transition-all"
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>
            <Link
              href="/auth/login"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-light rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all"
            >
              <LogIn className="w-4 h-4" />
              Log In
            </Link>
            <Link
              href="/auth/signup"
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-lg gradient-bg btn-glow shadow-lg shadow-primary/25"
            >
              <UserPlus className="w-4 h-4" />
              Sign Up Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="lg:hidden bg-dark-500/95 backdrop-blur-2xl border-t border-white/[0.06] animate-slide-down">
          <div className="container-custom py-4 space-y-1">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link
                  href={link.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    pathname === link.href
                      ? "text-primary-300 bg-primary/10"
                      : "text-light-400 hover:text-light hover:bg-white/[0.04]"
                  }`}
                >
                  {link.name}
                </Link>
                {link.children && (
                  <div className="ml-4 mt-1 space-y-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-light-500 hover:text-light hover:bg-white/[0.04] transition-all"
                      >
                        <child.icon className="w-4 h-4 text-primary-400" />
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="border-t border-white/[0.06] pt-3 mt-3 space-y-2">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-light-400 hover:text-light rounded-xl hover:bg-white/[0.04] transition-all"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <Link
                href="/auth/login"
                className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium border border-white/10 rounded-xl hover:bg-white/[0.04] transition-all"
              >
                <LogIn className="w-4 h-4" />
                Log In
              </Link>
              <Link
                href="/auth/signup"
                className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white rounded-xl gradient-bg btn-glow"
              >
                <UserPlus className="w-4 h-4" />
                Sign Up Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
