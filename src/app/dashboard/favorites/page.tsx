"use client";

import Link from "next/link";
import { Star, ArrowRight as ArrowRightIcon, FileText } from "lucide-react";
import { tools } from "@/lib/tools-data";
import { dashboardStats } from "@/lib/mock-data";
import * as LucideIcons from "lucide-react";

export default function FavoritesPage() {
  const icons = LucideIcons as unknown as Record<string, React.ElementType>;
  const favoriteToolsData = tools.filter(t => dashboardStats.favoriteTools.includes(t.slug));

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-light mb-2 flex items-center gap-2">
          <Star className="w-6 h-6 text-yellow-400" />
          Favorite Tools
        </h1>
        <p className="text-light-400">Quick access to your most-used tools.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {favoriteToolsData.map((tool) => {
          const ToolIcon = icons[tool.icon] || FileText;
          return (
            <Link
              key={tool.id}
              href={`/tools/${tool.category}/${tool.slug}`}
              className="glass glass-hover rounded-xl p-6 group"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${tool.color}15` }}
                >
                  <ToolIcon className="w-6 h-6" style={{ color: tool.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-light mb-1 group-hover:text-primary-200 transition-colors">{tool.name}</h3>
                  <p className="text-xs text-light-500 mb-3">{tool.description}</p>
                  <span className="inline-flex items-center gap-1 text-xs text-primary-300 font-medium group-hover:gap-2 transition-all">
                    Open Tool <ArrowRightIcon className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {favoriteToolsData.length === 0 && (
        <div className="text-center py-16">
          <Star className="w-12 h-12 text-light-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-light mb-2">No favorites yet</h3>
          <p className="text-light-500 mb-6">Star your most-used tools for quick access.</p>
          <Link href="/tools" className="px-6 py-2.5 rounded-xl gradient-bg text-white text-sm font-semibold">Explore Tools</Link>
        </div>
      )}
    </div>
  );
}
