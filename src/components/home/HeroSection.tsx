"use client";

import { useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Upload, ArrowRight, Play, FileText, Sparkles, Zap, Shield } from "lucide-react";
import { FloatingShapes } from "@/components/ui/FloatingShapes";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { stats } from "@/lib/mock-data";

export function HeroSection() {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      router.push("/tools");
    }
  }, [router]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      router.push("/tools");
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <FloatingShapes />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-transparent to-transparent" />

      <div className="container-custom relative z-10 py-16 md:py-24">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary-300" />
            <span className="text-sm font-medium text-primary-200">AI-Powered Document Platform</span>
            <span className="px-2 py-0.5 text-xs font-bold bg-primary/20 text-primary-200 rounded-full">NEW</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-6 animate-slide-up">
            <span className="text-light">Transform Documents.</span>
            <br />
            <span className="gradient-text-animated">Empower Students.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-light-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: "0.1s" }}>
            The fastest, most beautiful AI-powered platform with{" "}
            <span className="text-accent font-semibold">60+ tools</span> for PDF conversion, 
            AI study notes, resume building, and student productivity.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link
              href="/tools"
              className="group flex items-center gap-2 px-8 py-4 rounded-xl gradient-bg text-white font-semibold text-lg btn-glow shadow-xl shadow-primary/30 transition-all duration-300"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/about"
              className="group flex items-center gap-2 px-8 py-4 rounded-xl glass border border-white/10 text-light font-semibold text-lg hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300"
            >
              <Play className="w-5 h-5 text-primary-300" />
              Watch Demo
            </Link>
          </div>

          {/* Drag & Drop Upload Zone */}
          <div
            className={`max-w-2xl mx-auto mb-16 animate-slide-up transition-all duration-300 ${
              isDragOver ? "scale-[1.02]" : ""
            }`}
            style={{ animationDelay: "0.3s" }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleUploadClick}
          >
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden" 
              accept=".pdf,.docx,.xlsx,.pptx,.jpg,.png"
            />
            <div
              className={`relative glass rounded-2xl p-8 border-2 border-dashed transition-all duration-300 cursor-pointer group ${
                isDragOver
                  ? "border-primary bg-primary/5 shadow-neon"
                  : "border-white/10 hover:border-primary/30 hover:bg-white/[0.02]"
              }`}
            >
              <div className="flex flex-col items-center gap-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  isDragOver ? "bg-primary/20 scale-110" : "bg-white/[0.04] group-hover:bg-primary/10"
                }`}>
                  <Upload className={`w-7 h-7 transition-colors ${isDragOver ? "text-primary-300" : "text-light-400 group-hover:text-primary-300"}`} />
                </div>
                <div>
                  <p className="text-light font-semibold mb-1">
                    Drop your files here or{" "}
                    <span className="text-primary-300 underline underline-offset-4">browse</span>
                  </p>
                  <p className="text-sm text-light-500">
                    Supports PDF, DOCX, XLSX, PPTX, JPG, PNG and more
                  </p>
                </div>
              </div>
              {/* Animated corner accents */}
              <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-primary/30 rounded-tl-lg" />
              <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-primary/30 rounded-tr-lg" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-primary/30 rounded-bl-lg" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-primary/30 rounded-br-lg" />
            </div>
          </div>

          {/* Floating PDF animation */}
          <div className="relative max-w-3xl mx-auto mb-16 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="relative">
              {/* Main PDF card */}
              <div className="glass rounded-2xl p-6 md:p-8 border border-white/[0.08] shadow-2xl shadow-black/40">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/[0.06]">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                    <div className="w-3 h-3 rounded-full bg-green-400/60" />
                  </div>
                  <div className="flex-1 h-6 rounded-lg bg-white/[0.04] flex items-center px-3">
                    <span className="text-xs text-light-600">document.pdf — PDF Nova Editor</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: FileText, label: "Convert", color: "text-primary-300" },
                    { icon: Sparkles, label: "AI Enhance", color: "text-secondary-300" },
                    { icon: Shield, label: "Secure", color: "text-accent" },
                  ].map((item, i) => (
                    <div key={i} className="glass rounded-xl p-4 text-center hover:bg-white/[0.04] transition-all cursor-pointer group/card">
                      <item.icon className={`w-6 h-6 ${item.color} mx-auto mb-2 group-hover/card:scale-110 transition-transform`} />
                      <span className="text-xs font-medium text-light-400">{item.label}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 space-y-2">
                  {[85, 60, 45].map((w, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="h-2 rounded-full bg-white/[0.04] flex-1">
                        <div className="h-full rounded-full gradient-bg-animated" style={{ width: `${w}%` }} />
                      </div>
                      <span className="text-xs text-light-600 w-8">{w}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2 border border-green-500/20 animate-float shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs font-medium text-green-300">AI Processing</span>
                </div>
              </div>

              <div className="absolute -bottom-3 -left-3 glass rounded-xl px-4 py-2 border border-accent/20 animate-float-slow shadow-lg">
                <div className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-accent" />
                  <span className="text-xs font-medium text-accent">Lightning Fast</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center animate-fade-in" style={{ animationDelay: `${0.5 + i * 0.1}s` }}>
                <div className="text-3xl md:text-4xl font-extrabold gradient-text mb-1">
                  <AnimatedCounter target={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-light-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
