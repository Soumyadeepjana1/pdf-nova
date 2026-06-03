import Link from "next/link";
import { Calendar, Clock, ArrowRight, Search, Tag } from "lucide-react";
import { blogPosts } from "@/lib/mock-data";
import { FloatingShapes } from "@/components/ui/FloatingShapes";

export default function BlogPage() {
  const categories = ["All", "Student Tips", "AI & Education", "Career", "Security", "Academic", "Technology"];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <FloatingShapes />
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-light mb-4">
            PDF Nova <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-lg text-light-400">
            Tips, guides, and insights for students and professionals.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 max-w-3xl mx-auto">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-light-600" />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-3 rounded-xl glass border border-white/10 text-sm text-light placeholder:text-light-600 focus:outline-none focus:border-primary/40"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                i === 0 ? "gradient-bg text-white shadow-lg shadow-primary/20" : "glass text-light-400 hover:text-light hover:bg-white/[0.06]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="glass glass-hover rounded-2xl overflow-hidden group"
            >
              {/* Image placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center">
                    <Tag className="w-7 h-7 text-primary-300" />
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-primary/20 text-primary-200 backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-lg font-bold text-light mb-2 group-hover:text-primary-200 transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-sm text-light-400 mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-light-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-light-600 group-hover:text-primary-300 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
