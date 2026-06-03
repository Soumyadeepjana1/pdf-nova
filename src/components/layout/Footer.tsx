import Link from "next/link";
import { Zap, ExternalLink, Hash, Globe, Mail, Heart } from "lucide-react";

const footerLinks = {
  "PDF Tools": [
    { name: "PDF Editor", href: "/tools/pdf/pdf-editor" },
    { name: "Merge PDF", href: "/tools/pdf/merge-pdf" },
    { name: "Compress PDF", href: "/tools/pdf/compress-pdf" },
    { name: "PDF to Word", href: "/tools/pdf/pdf-to-word" },
    { name: "All PDF Tools", href: "/tools?category=pdf" },
  ],
  "Student Tools": [
    { name: "Resume Builder", href: "/tools/student/resume-builder" },
    { name: "Citation Generator", href: "/tools/student/citation-generator" },
    { name: "CGPA Calculator", href: "/tools/student/cgpa-calculator" },
    { name: "Study Planner", href: "/tools/student/study-planner" },
    { name: "All Student Tools", href: "/tools?category=student" },
  ],
  "AI Tools": [
    { name: "AI Study Notes", href: "/tools/ai/ai-study-notes" },
    { name: "AI Summarizer", href: "/tools/ai/ai-notes-summarizer" },
    { name: "AI Resume Writer", href: "/tools/ai/ai-resume-writer" },
    { name: "AI Grammar Fixer", href: "/tools/ai/ai-grammar-fixer" },
    { name: "All AI Tools", href: "/tools?category=ai" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Pricing", href: "/pricing" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-dark-600/50">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container-custom py-16 md:py-20">
        {/* Newsletter Section */}
        <div className="glass rounded-2xl p-8 md:p-12 mb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-light mb-2">
                Stay ahead with PDF Nova
              </h3>
              <p className="text-light-500">
                Get the latest updates, tips, and student resources delivered to your inbox.
              </p>
            </div>
            <div className="flex w-full md:w-auto gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-72 px-4 py-3 rounded-xl bg-dark-500/80 border border-white/10 text-sm text-light placeholder:text-light-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
              />
              <button className="px-6 py-3 rounded-xl gradient-bg text-sm font-semibold text-white btn-glow whitespace-nowrap shadow-lg shadow-primary/25">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center shadow-neon">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-light">PDF</span>
                <span className="gradient-text ml-1">Nova</span>
              </span>
            </Link>
            <p className="text-sm text-light-500 leading-relaxed mb-6">
              Transform Documents. Empower Students. The fastest, most beautiful AI-powered document platform.
            </p>
            <div className="flex gap-3">
              {[
                { icon: ExternalLink, href: "#" },
                { icon: Hash, href: "#" },
                { icon: Globe, href: "#" },
                { icon: Mail, href: "#" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-light-500 hover:text-primary-300 hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
                  aria-label={`Social link ${i + 1}`}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-light mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-light-500 hover:text-primary-300 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-light-600">
            © {new Date().getFullYear()} PDF Nova. All rights reserved.
          </p>
          <p className="text-sm text-light-600 flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> for students worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
