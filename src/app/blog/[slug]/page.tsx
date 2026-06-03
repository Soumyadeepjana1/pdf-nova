import Link from "next/link";
import { Calendar, Clock, ChevronLeft, User, Tag } from "lucide-react";
import { blogPosts } from "@/lib/mock-data";
import { FloatingShapes } from "@/components/ui/FloatingShapes";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find(p => p.slug === params.slug);
  const relatedPosts = blogPosts.filter(p => p.slug !== params.slug).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-light mb-2">Post not found</h1>
          <Link href="/blog" className="text-primary-300 hover:underline">Back to blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <FloatingShapes />
      <div className="container-custom relative z-10">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-light-500 hover:text-primary-300 mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Blog
        </Link>

        <article className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <span className="inline-block px-3 py-1 rounded-lg text-xs font-semibold bg-primary/10 text-primary-300 border border-primary/20 mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-light mb-4 leading-tight">{post.title}</h1>
            <div className="flex items-center gap-4 text-sm text-light-500">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{post.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{post.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime}</span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="h-64 md:h-80 rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 mb-10 flex items-center justify-center">
            <div className="w-20 h-20 rounded-2xl glass flex items-center justify-center">
              <Tag className="w-9 h-9 text-primary-300" />
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert max-w-none mb-16">
            <div className="space-y-6 text-light-300 leading-relaxed">
              <p className="text-lg">{post.excerpt}</p>
              <p>In today&apos;s fast-paced academic environment, having the right tools can make all the difference between struggling with document management and having a seamless workflow. PDF Nova brings together the most essential tools students need, all powered by cutting-edge AI technology.</p>
              <h2 className="text-2xl font-bold text-light mt-8 mb-4">Why Students Need Better Tools</h2>
              <p>The traditional approach to document management — downloading files, opening desktop software, making changes, and re-uploading — is inefficient and time-consuming. Modern students need tools that work instantly in the browser, across all devices.</p>
              <p>With PDF Nova, students can convert, edit, and enhance their documents in seconds. Our AI-powered features take it a step further, offering study notes generation, assignment assistance, and automated citation generation that saves hours of manual work.</p>
              <h2 className="text-2xl font-bold text-light mt-8 mb-4">Key Takeaways</h2>
              <ul className="space-y-2 list-disc list-inside">
                <li>Modern document tools should work entirely in the browser</li>
                <li>AI integration can save students 5-10 hours per week</li>
                <li>Cloud-based tools ensure your work is always accessible</li>
                <li>Security and privacy should never be compromised</li>
              </ul>
              <p>Ready to transform your document workflow? <Link href="/auth/signup" className="text-primary-300 hover:underline">Get started with PDF Nova for free</Link>.</p>
            </div>
          </div>

          {/* Share */}
          <div className="glass rounded-2xl p-6 mb-12 flex items-center justify-between">
            <p className="text-sm font-medium text-light-400">Found this helpful? Share it!</p>
            <div className="flex gap-2">
              {["Twitter", "LinkedIn", "Copy Link"].map((platform) => (
                <button key={platform} className="px-4 py-2 rounded-lg glass border border-white/10 text-xs font-medium text-light-400 hover:text-light hover:bg-white/[0.06] transition-all">
                  {platform}
                </button>
              ))}
            </div>
          </div>
        </article>

        {/* Related Posts */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-xl font-bold text-light mb-6">Related Articles</h3>
          <div className="grid md:grid-cols-3 gap-5">
            {relatedPosts.map((rp) => (
              <Link key={rp.id} href={`/blog/${rp.slug}`} className="glass glass-hover rounded-xl p-5 group">
                <span className="text-xs font-semibold text-primary-300 mb-2 block">{rp.category}</span>
                <h4 className="text-sm font-semibold text-light mb-2 group-hover:text-primary-200 transition-colors line-clamp-2">{rp.title}</h4>
                <div className="flex items-center gap-2 text-xs text-light-500">
                  <span>{rp.date}</span>
                  <span>•</span>
                  <span>{rp.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
