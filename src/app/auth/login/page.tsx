"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, Zap, ExternalLink, Globe, Smartphone, ArrowRight, Loader2 } from "lucide-react";
import { FloatingShapes } from "@/components/ui/FloatingShapes";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginMethod, setLoginMethod] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email format";
    if (loginMethod === "email" && !password) newErrors.password = "Password is required";
    if (loginMethod === "email" && password && password.length < 6) newErrors.password = "Minimum 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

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
          <h1 className="text-2xl font-bold text-light mb-2">Welcome back</h1>
          <p className="text-light-500 text-sm">Sign in to your account to continue</p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-8 border border-white/[0.08]">
          {/* Social Login */}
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

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-xs text-light-600 uppercase tracking-wider">or continue with</span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          {/* Login Method Toggle */}
          <div className="flex items-center gap-2 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06] mb-6">
            <button
              onClick={() => setLoginMethod("email")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-all ${
                loginMethod === "email" ? "gradient-bg text-white shadow-md" : "text-light-500 hover:text-light"
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              Email & Password
            </button>
            <button
              onClick={() => setLoginMethod("otp")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-all ${
                loginMethod === "otp" ? "gradient-bg text-white shadow-md" : "text-light-500 hover:text-light"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              OTP Login
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-light-300 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-600" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrors(prev => ({...prev, email: ""})); }}
                  placeholder="you@university.edu"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-light placeholder:text-light-600 focus:outline-none focus:ring-2 transition-all ${
                    errors.email ? "border-danger/40 focus:ring-danger/20" : "border-white/10 focus:border-primary/40 focus:ring-primary/20"
                  }`}
                />
              </div>
              {errors.email && <p className="text-xs text-danger mt-1">{errors.email}</p>}
            </div>

            {/* Password or OTP */}
            {loginMethod === "email" ? (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-light-300">Password</label>
                  <Link href="/auth/forgot-password" className="text-xs text-primary-300 hover:underline">Forgot password?</Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-600" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setErrors(prev => ({...prev, password: ""})); }}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-10 py-3 rounded-xl bg-white/[0.03] border text-sm text-light placeholder:text-light-600 focus:outline-none focus:ring-2 transition-all ${
                      errors.password ? "border-danger/40 focus:ring-danger/20" : "border-white/10 focus:border-primary/40 focus:ring-primary/20"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-light-600 hover:text-light-400"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-danger mt-1">{errors.password}</p>}
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-light-300 mb-1.5">OTP Code</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength={1}
                      className="w-full h-12 text-center rounded-xl bg-white/[0.03] border border-white/10 text-lg font-bold text-light focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  ))}
                </div>
                <button type="button" className="mt-2 text-xs text-primary-300 hover:underline">
                  Send OTP to email
                </button>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl gradient-bg text-white font-semibold btn-glow shadow-lg shadow-primary/25 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-light-500 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/auth/signup" className="text-primary-300 font-medium hover:underline">
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
}
