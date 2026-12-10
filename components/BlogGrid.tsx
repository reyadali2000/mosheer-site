"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blog";

export function BlogGrid() {
  const [category, setCategory] = useState<(typeof BLOG_CATEGORIES)[number]>("الكل");
  const filtered =
    category === "الكل" ? BLOG_POSTS : BLOG_POSTS.filter((post) => post.category === category);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-10">
        {BLOG_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              category === cat
                ? "bg-[#D4AF37] text-[#070D1F] shadow-[0_0_15px_rgba(212,175,55,.4)]"
                : "border border-white/10 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="grad-border rounded-3xl bg-[#0B132B]/85 border border-white/5 hover:border-[#D4AF37]/40 p-6 sm:p-7 transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4 text-xs">
                <span className="bg-[#D4AF37]/15 text-[#D4AF37] px-3 py-1 rounded-full font-semibold">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-gray-400">
                  <Clock size={13} />
                  {post.readTime}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors mb-3 leading-snug">
                {post.title}
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">{post.excerpt}</p>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#00F0FF] font-medium">
              <span>اقرأ المقال</span>
              <ArrowLeft size={14} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
