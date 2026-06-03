"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Grid3X3, FileText, GraduationCap, Sparkles, Wrench, Crown, ArrowRight } from "lucide-react";
import { tools, categories } from "@/lib/tools-data";
import { FloatingShapes } from "@/components/ui/FloatingShapes";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import * as LucideIcons from "lucide-react";

const categoryIcons: Record<string, React.ElementType> = {
  all: Grid3X3,
  pdf: FileText,
  student: GraduationCap,
  ai: Sparkles,
  utility: Wrench,
};

export default function ToolsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTools = useMemo(() => {
    let result = activeCategory === "all" ? tools : tools.filter(t => t.category === activeCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  const getIcon = (iconName: string): React.ElementType => {
    const icons = LucideIcons as unknown as Record<string, React.ElementType>;
    return icons[iconName] || FileText;
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <FloatingShapes />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-light mb-4">
            All <span className="gradient-text">Tools</span>
          </h1>
          <p className="text-lg text-light-400">
            60+ powerful tools for PDF conversion, AI assistance, student productivity, and everyday utilities.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-light-500" />
            <input
              type="text"
              placeholder="Search tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl glass border border-white/10 text-light placeholder:text-light-600 text-sm focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.id];
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "gradient-bg text-white shadow-lg shadow-primary/25"
                    : "glass text-light-400 hover:text-light hover:bg-white/[0.06]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.name}
                <span className={`px-1.5 py-0.5 rounded-md text-xs ${
                  activeCategory === cat.id ? "bg-white/20" : "bg-white/[0.06]"
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tools Grid */}
        {filteredTools.length === 0 ? (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-light-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-light mb-2">No tools found</h3>
            <p className="text-light-500">Try a different search term or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTools.map((tool, i) => {
              const ToolIcon = getIcon(tool.icon);
              return (
                <ScrollReveal key={tool.id} delay={Math.min(i * 40, 400)}>
                  <Link
                    href={`/tools/${tool.category}/${tool.slug}`}
                    className="glass glass-hover rounded-xl p-5 flex flex-col h-full group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                        style={{ backgroundColor: `${tool.color}15` }}
                      >
                        <ToolIcon className="w-5 h-5" style={{ color: tool.color }} />
                      </div>
                      <div className="flex items-center gap-2">
                        {tool.isPremium && (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-secondary/10 text-secondary-300 border border-secondary/20">
                            <Crown className="w-2.5 h-2.5" /> PRO
                          </span>
                        )}
                      </div>
                    </div>
                    <h3 className="text-sm font-semibold text-light mb-1.5 group-hover:text-primary-200 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-light-500 leading-relaxed mb-3 flex-1">
                      {tool.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        <span className="px-2 py-0.5 rounded-md text-[10px] bg-white/[0.04] text-light-500">{tool.inputType}</span>
                        <span className="text-[10px] text-light-600">→</span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] bg-white/[0.04] text-light-500">{tool.outputType}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-light-600 group-hover:text-primary-300 group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
