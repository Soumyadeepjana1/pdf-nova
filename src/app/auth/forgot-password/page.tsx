"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Zap, ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import { FloatingShapes } from "@/components/ui/FloatingShapes";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { setError("Email is required"); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Invalid email format"); return; }
    setIsLoading(true);
    setTimeout(() => { setIsLoading(false); setIsSent(true); }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
      <FloatingShapes />
      <div className="w-full max-w-md relative z-10">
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
          <h1 className="text-2xl font-bold text-light mb-2">
            {isSent ? "Check your email" : "Reset your password"}
          </h1>
          <p className="text-light-500 text-sm">
            {isSent
              ? "We sent a password reset link to your email"
              : "Enter your email and we'll send you a reset link"
            }
          </p>
        </div>

        <div className="glass rounded-2xl p-8 border border-white/[0.08]">
          {isSent ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-success" />
              </div>
              <p className="text-sm text-light-400 mb-2">
                We sent a link to <span className="text-light font-medium">{email}</span>
              </p>
              <p className="text-xs text-light-600 mb-6">Didn&apos;t receive it? Check your spam folder or try again.</p>
              <button
                onClick={() => { setIsSent(false); setEmail(""); }}
                className="text-sm text-primary-300 hover:underline"
              >
                Try a different email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-light-300 mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-600" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(""); }}
                    placeholder="you@university.edu"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border text-sm text-light placeholder:text-light-600 focus:outline-none focus:ring-2 transition-all ${
                      error ? "border-danger/40 focus:ring-danger/20" : "border-white/10 focus:border-primary/40 focus:ring-primary/20"
                    }`}
                  />
                </div>
                {error && <p className="text-xs text-danger mt-1">{error}</p>}
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl gradient-bg text-white font-semibold btn-glow shadow-lg shadow-primary/25 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : "Send Reset Link"}
              </button>
            </form>
          )}
        </div>

        <div className="text-center mt-6">
          <Link href="/auth/login" className="inline-flex items-center gap-1.5 text-sm text-light-500 hover:text-primary-300 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
