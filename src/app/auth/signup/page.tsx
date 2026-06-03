"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, User, Eye, EyeOff, Zap, ExternalLink, Globe, Loader2, CheckCircle } from "lucide-react";
import { FloatingShapes } from "@/components/ui/FloatingShapes";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", terms: false });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const passwordStrength = (): { level: number; label: string; color: string } => {
    const p = formData.password;
    if (!p) return { level: 0, label: "", color: "" };
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    if (score <= 1) return { level: 1, label: "Weak", color: "bg-danger" };
    if (score === 2) return { level: 2, label: "Fair", color: "bg-warning" };
    if (score === 3) return { level: 3, label: "Good", color: "bg-accent" };
    return { level: 4, label: "Strong", color: "bg-success" };
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.name.trim()) e.name = "Name is required";
    if (!formData.email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = "Invalid email format";
    if (!formData.password) e.password = "Password is required";
    else if (formData.password.length < 8) e.password = "Minimum 8 characters";
    if (!formData.terms) e.terms = "You must accept the terms";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  const strength = passwordStrength();

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
      <FloatingShapes />
      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-neon">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold">
              <span className="text-light">PDF</span>
              <span className="gradient-text ml-1">Nova</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-light mb-2">Create your account</h1>
          <p className="text-light-500 text-sm">Start with 5 free conversions per day</p>
        </div>

        <div className="glass rounded-2xl p-8 border border-white/[0.08]">
          {/* Social */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl glass border border-white/10 text-sm font-medium text-light-300 hover:bg-white/[0.06] hover:border-white/20 transition-all">
              <Globe className="w-4 h-4" />
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl glass border border-white/10 text-sm font-medium text-light-300 hover:bg-white/[0.06] hover:border-white/20 transition-all">
              <ExternalLink className="w-4 h-4" />
              GitHub
            </button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-xs text-light-600 uppercase tracking-wider">or</span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-light-300 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-600" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => { setFormData(p => ({...p, name: e.target.value})); setErrors(p => ({...p, name: ""})); }}
                  placeholder="John Doe"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-light placeholder:text-light-600 focus:outline-none focus:ring-2 transition-all ${
                    errors.name ? "border-danger/40 focus:ring-danger/20" : "border-white/10 focus:border-primary/40 focus:ring-primary/20"
                  }`}
                />
              </div>
              {errors.name && <p className="text-xs text-danger mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-light-300 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-600" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => { setFormData(p => ({...p, email: e.target.value})); setErrors(p => ({...p, email: ""})); }}
                  placeholder="you@university.edu"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-light placeholder:text-light-600 focus:outline-none focus:ring-2 transition-all ${
                    errors.email ? "border-danger/40 focus:ring-danger/20" : "border-white/10 focus:border-primary/40 focus:ring-primary/20"
                  }`}
                />
              </div>
              {errors.email && <p className="text-xs text-danger mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-light-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-600" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => { setFormData(p => ({...p, password: e.target.value})); setErrors(p => ({...p, password: ""})); }}
                  placeholder="Minimum 8 characters"
                  className={`w-full pl-10 pr-10 py-3 rounded-xl bg-white/[0.03] border text-sm text-light placeholder:text-light-600 focus:outline-none focus:ring-2 transition-all ${
                    errors.password ? "border-danger/40 focus:ring-danger/20" : "border-white/10 focus:border-primary/40 focus:ring-primary/20"
                  }`}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-light-600 hover:text-light-400">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-danger mt-1">{errors.password}</p>}
              {/* Strength meter */}
              {formData.password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i <= strength.level ? strength.color : "bg-white/[0.06]"}`} />
                    ))}
                  </div>
                  <p className="text-xs text-light-500">Password strength: <span className={`font-medium ${strength.level >= 3 ? "text-success" : strength.level === 2 ? "text-warning" : "text-danger"}`}>{strength.label}</span></p>
                </div>
              )}
            </div>

            {/* Terms */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.terms}
                  onChange={(e) => { setFormData(p => ({...p, terms: e.target.checked})); setErrors(p => ({...p, terms: ""})); }}
                  className="w-4 h-4 mt-0.5 rounded border-white/20 bg-white/[0.04] text-primary focus:ring-primary/30"
                />
                <span className="text-xs text-light-500">
                  I agree to the{" "}
                  <Link href="/terms" className="text-primary-300 hover:underline">Terms of Service</Link>
                  {" "}and{" "}
                  <Link href="/privacy" className="text-primary-300 hover:underline">Privacy Policy</Link>
                </span>
              </label>
              {errors.terms && <p className="text-xs text-danger mt-1">{errors.terms}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl gradient-bg text-white font-semibold btn-glow shadow-lg shadow-primary/25 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
            >
              {isLoading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Creating account...</>
              ) : (
                <><CheckCircle className="w-4 h-4" /> Create Account</>
              )}
            </button>
          </form>

          {/* Benefits */}
          <div className="mt-6 pt-6 border-t border-white/[0.06]">
            <div className="grid grid-cols-2 gap-2">
              {["5 free conversions/day", "3 AI generations/day", "500MB storage", "No credit card needed"].map((b, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <CheckCircle className="w-3 h-3 text-success shrink-0" />
                  <span className="text-[11px] text-light-500">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-light-500 mt-6">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-primary-300 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
