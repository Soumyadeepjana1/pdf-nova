"use client";

import { useState } from "react";
import { FileText, Grid3X3, List, Search, Trash2, Download } from "lucide-react";
import { dashboardStats } from "@/lib/mock-data";

export default function FilesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [searchQuery, setSearchQuery] = useState("");

  const files = dashboardStats.recentFiles.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-light">My Files</h1>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-light-600" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl glass border border-white/10 text-sm text-light placeholder:text-light-600 focus:outline-none focus:border-primary/40 w-56"
            />
          </div>
          <div className="flex items-center gap-1 p-1 rounded-lg glass border border-white/[0.06]">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md transition-all ${viewMode === "grid" ? "bg-primary/10 text-primary-300" : "text-light-500 hover:text-light"}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-md transition-all ${viewMode === "list" ? "bg-primary/10 text-primary-300" : "text-light-500 hover:text-light"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {viewMode === "list" ? (
        <div className="glass rounded-2xl overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/[0.06] text-xs font-semibold text-light-500 uppercase tracking-wider">
            <div className="col-span-5">Name</div>
            <div className="col-span-2">Size</div>
            <div className="col-span-2">Tool</div>
            <div className="col-span-2">Modified</div>
            <div className="col-span-1"></div>
          </div>
          {files.map((file) => (
            <div key={file.id} className="grid grid-cols-12 gap-4 p-4 border-b border-white/[0.04] hover:bg-white/[0.02] transition-all items-center group">
              <div className="col-span-5 flex items-center gap-3 min-w-0">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  file.type === "pdf" ? "bg-red-500/10" : file.type === "docx" ? "bg-blue-500/10" : file.type === "pptx" ? "bg-orange-500/10" : "bg-green-500/10"
                }`}>
                  <FileText className={`w-4 h-4 ${
                    file.type === "pdf" ? "text-red-400" : file.type === "docx" ? "text-blue-400" : file.type === "pptx" ? "text-orange-400" : "text-green-400"
                  }`} />
                </div>
                <span className="text-sm font-medium text-light truncate">{file.name}</span>
              </div>
              <div className="col-span-2 text-sm text-light-500">{file.size}</div>
              <div className="col-span-2 text-sm text-light-500">{file.tool}</div>
              <div className="col-span-2 text-sm text-light-500">{file.date}</div>
              <div className="col-span-1 flex items-center gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 rounded-lg hover:bg-white/[0.06] text-light-500 hover:text-light"><Download className="w-3.5 h-3.5" /></button>
                <button className="p-1.5 rounded-lg hover:bg-danger/10 text-light-500 hover:text-danger"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {files.map((file) => (
            <div key={file.id} className="glass glass-hover rounded-xl p-5 cursor-pointer group">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 ${
                file.type === "pdf" ? "bg-red-500/10" : file.type === "docx" ? "bg-blue-500/10" : "bg-green-500/10"
              }`}>
                <FileText className={`w-6 h-6 ${
                  file.type === "pdf" ? "text-red-400" : file.type === "docx" ? "text-blue-400" : "text-green-400"
                }`} />
              </div>
              <p className="text-sm font-medium text-light text-center truncate">{file.name}</p>
              <p className="text-xs text-light-500 text-center mt-1">{file.size} • {file.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
