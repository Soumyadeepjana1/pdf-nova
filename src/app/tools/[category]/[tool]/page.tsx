"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Upload, Download, Settings, ChevronLeft, Crown, Star, ArrowRight,
  FileText, CheckCircle, Loader2, X
} from "lucide-react";
import { getToolBySlug, tools } from "@/lib/tools-data";
import { FloatingShapes } from "@/components/ui/FloatingShapes";
import { iconMap } from "@/lib/icon-map";

export default function ToolPage() {
  const params = useParams();
  const slug = params.tool as string;
  const tool = getToolBySlug(slug);
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  if (!tool) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-light mb-2">Tool not found</h1>
          <Link href="/tools" className="text-primary-300 hover:underline">Back to tools</Link>
        </div>
      </div>
    );
  }

  const icons = iconMap;
  const ToolIcon = icons[tool.icon] || FileText;

  const relatedTools = tools
    .filter(t => t.category === tool.category && t.id !== tool.id)
    .slice(0, 4);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleProcess = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    
    try {
      const formData = new FormData();
      formData.append("file", files[0]);
      
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");

      // We simulate any tool-specific action from API response here
      setIsProcessing(false);
      setIsComplete(true);
    } catch (error) {
      console.error(error);
      setIsProcessing(false);
      alert("An error occurred during processing.");
    }
  };

  const handleReset = () => {
    setFiles([]);
    setIsProcessing(false);
    setIsComplete(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <FloatingShapes />
      <div className="container-custom relative z-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-light-500 mb-8">
          <Link href="/tools" className="hover:text-primary-300 transition-colors flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" />
            All Tools
          </Link>
          <span>/</span>
          <span className="capitalize">{tool.category}</span>
          <span>/</span>
          <span className="text-light">{tool.name}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tool Header */}
            <div className="flex items-start gap-4 mb-8">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${tool.color}15` }}
              >
                <ToolIcon className="w-7 h-7" style={{ color: tool.color }} />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-2xl md:text-3xl font-bold text-light">{tool.name}</h1>
                  {tool.isPremium && (
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-secondary/10 text-secondary-300 border border-secondary/20">
                      <Crown className="w-3 h-3" /> PRO
                    </span>
                  )}
                </div>
                <p className="text-light-400">{tool.description}</p>
              </div>
            </div>

            {/* Upload / Process Area */}
            <div className="glass rounded-2xl p-8 mb-8">
              {!isComplete ? (
                <>
                  {/* Upload Zone */}
                  {files.length === 0 && (
                    <div
                      className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer ${
                        isDragOver
                          ? "border-primary bg-primary/5"
                          : "border-white/10 hover:border-primary/30 hover:bg-white/[0.02]"
                      }`}
                      onClick={handleUploadClick}
                      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                      onDragLeave={() => setIsDragOver(false)}
                      onDrop={handleDrop}
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange}
                        className="hidden" 
                        accept={tool.inputType === "PDF" ? ".pdf" : tool.inputType === "Image" ? "image/*" : undefined}
                      />
                      <Upload className="w-12 h-12 text-light-500 mx-auto mb-4" />
                      <p className="text-lg font-semibold text-light mb-2">
                        Drop your {tool.inputType} file here
                      </p>
                      <p className="text-sm text-light-500 mb-4">or click to browse</p>
                      <span className="px-4 py-2 rounded-lg text-sm glass border border-white/10 text-light-400">
                        Select File
                      </span>
                    </div>
                  )}

                  {/* File queued */}
                  {files.length > 0 && !isProcessing && (
                    <div>
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] mb-6">
                        <div className="flex items-center gap-3">
                          <FileText className="w-8 h-8 text-primary-300" />
                          <div>
                            <p className="text-sm font-medium text-light">{files[0].name}</p>
                            <p className="text-xs text-light-500">{formatBytes(files[0].size)} • Ready to process</p>
                          </div>
                        </div>
                        <button onClick={handleReset} className="p-1.5 rounded-lg hover:bg-white/[0.06]">
                          <X className="w-4 h-4 text-light-500" />
                        </button>
                      </div>

                      {/* Options */}
                      <div className="glass rounded-xl p-5 mb-6">
                        <div className="flex items-center gap-2 mb-4">
                          <Settings className="w-4 h-4 text-light-400" />
                          <h3 className="text-sm font-semibold text-light">Options</h3>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {tool.features.map((f, i) => (
                            <label key={i} className="flex items-center gap-3 cursor-pointer group">
                              <input type="checkbox" defaultChecked={i === 0} className="w-4 h-4 rounded border-white/20 bg-white/[0.04] text-primary focus:ring-primary/30" />
                              <span className="text-sm text-light-400 group-hover:text-light transition-colors">{f}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={handleProcess}
                        className="w-full py-3.5 rounded-xl gradient-bg text-white font-semibold btn-glow shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
                      >
                        <ToolIcon className="w-5 h-5" />
                        Process {tool.name}
                      </button>
                    </div>
                  )}

                  {/* Processing */}
                  {isProcessing && (
                    <div className="text-center py-12">
                      <div className="relative w-20 h-20 mx-auto mb-6">
                        <div className="absolute inset-0 rounded-full border-4 border-white/[0.06]" />
                        <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                        <div className="absolute inset-3 rounded-full bg-primary/10 flex items-center justify-center">
                          <Loader2 className="w-6 h-6 text-primary-300 animate-spin" />
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-light mb-2">Processing your file...</h3>
                      <p className="text-sm text-light-500">This usually takes a few seconds</p>
                      <div className="max-w-xs mx-auto mt-6">
                        <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                          <div className="h-full rounded-full gradient-bg-animated" style={{ width: "70%", transition: "width 2s ease" }} />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* Complete */
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-success" />
                  </div>
                  <h3 className="text-xl font-semibold text-light mb-2">Processing Complete!</h3>
                  <p className="text-sm text-light-500 mb-6">Your file is ready to download</p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 rounded-xl gradient-bg text-white font-semibold btn-glow shadow-lg shadow-primary/25">
                      <Download className="w-5 h-5" />
                      Download Result
                    </button>
                    <button
                      onClick={handleReset}
                      className="px-6 py-3 rounded-xl glass border border-white/10 text-light font-medium hover:bg-white/[0.06] transition-all"
                    >
                      Process Another File
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Features */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-bold text-light mb-4">About {tool.name}</h2>
              <p className="text-sm text-light-400 leading-relaxed mb-6">{tool.description}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {tool.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-success shrink-0" />
                    <span className="text-sm text-light-300">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tool Info */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-light mb-4">Tool Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-light-500">Category</span>
                  <span className="text-light capitalize">{tool.category}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-light-500">Input</span>
                  <span className="text-light">{tool.inputType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-light-500">Output</span>
                  <span className="text-light">{tool.outputType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-light-500">Popularity</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <span className="text-light">{tool.popularity}%</span>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-light-500">Access</span>
                  <span className={tool.isPremium ? "text-secondary-300" : "text-success"}>
                    {tool.isPremium ? "Premium" : "Free"}
                  </span>
                </div>
              </div>
            </div>

            {/* Related Tools */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-light mb-4">Related Tools</h3>
              <div className="space-y-2">
                {relatedTools.map((rt) => {
                  const RtIcon = icons[rt.icon] || FileText;
                  return (
                    <Link
                      key={rt.id}
                      href={`/tools/${rt.category}/${rt.slug}`}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${rt.color}15` }}>
                        <RtIcon className="w-4 h-4" style={{ color: rt.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-light-300 group-hover:text-light truncate">{rt.name}</p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-light-600 group-hover:text-primary-300 transition-colors" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
