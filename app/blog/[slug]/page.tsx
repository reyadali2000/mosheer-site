import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Calendar, CheckCircle2 } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { OrderButton } from "@/components/OrderButton";
import { Breadcrumb } from "@/components/Breadcrumb";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: "المقال غير موجود | شركة مُشير" };
  }
  return {
    title: `${post.title} | مدونة مُشير`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    publisher: {
      "@type": "Organization",
      name: "شركة مُشير للبرمجيات والتسويق الرقمي",
    },
  };

  return (
    <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto" dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Breadcrumb
        items={[
          { label: "الرئيسية", href: "/" },
          { label: "المدونة", href: "/blog" },
          { label: post.title },
        ]}
      />

      <article className="rounded-3xl bg-[#0B132B]/90 border border-white/10 p-6 sm:p-10 mb-10">
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-4">
          <span className="bg-[#D4AF37]/15 text-[#D4AF37] px-3 py-1 rounded-full font-semibold">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={13} />
            {post.readTime}
          </span>
          <span className="inline-flex items-center gap-1" dir="ltr">
            <Calendar size={13} />
            {post.publishedAt}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4 leading-snug">
          {post.title}
        </h1>
        <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-8 pb-6 border-b border-white/10">
          {post.excerpt}
        </p>

        <div className="space-y-8">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-xl sm:text-2xl font-bold text-[#D4AF37] mb-3">{sec.heading}</h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-3">{sec.body}</p>
              {sec.points && (
                <ul className="space-y-2 mt-3">
                  {sec.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <CheckCircle2 size={16} className="text-[#00F0FF] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      <div className="rounded-3xl bg-[#0F1A3A]/80 border border-[#D4AF37]/25 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs text-[#00F0FF] font-semibold block mb-1">خدمة مرتبطة</span>
          <h3 className="text-lg sm:text-xl font-bold text-white">{post.relatedServiceTitle}</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/services/${post.relatedServiceSlug}`}
            className="px-5 py-3 rounded-xl border border-white/15 text-sm text-gray-200 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
          >
            تفاصيل الخدمة
          </Link>
          <OrderButton label="اطلب استشارة" defaultService={post.relatedServiceTitle} />
        </div>
      </div>
    </main>
  );
}
