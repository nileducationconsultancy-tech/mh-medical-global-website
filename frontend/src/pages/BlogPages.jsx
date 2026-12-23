import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import SEOHead from "../components/common/SEOHead";
import BannerBackground from "../components/common/BannerBackground";
import { blogData, getBlogPostBySlug } from "../data/blogData";
import {
  BookOpen,
  Calendar,
  Clock,
  User,
  Tag,
  ArrowRight,
  Share2,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Sparkles
} from "lucide-react";
import { DisclaimerBanner } from "../components/common/SourceBadge";
import { siteConfig } from "../config/site";

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "NMC & Regulatory", "Fees & Budget", "University Rankings", "Medical Career & NExT"];

  const filteredPosts = selectedCategory === "All"
    ? blogData
    : blogData.filter((b) => b.category === selectedCategory);

  return (
    <div className="space-y-12 pb-16 font-sans">
      <SEOHead
        title="Uzbekistan MBBS Knowledge Hub & Blog | NMC Guidelines, Fees & Rankings | MH GLOBAL EDUCATION CONSULTANT"
        description="Expert medical education articles, NMC FMGL regulations, NExT exam roadmaps, living costs, and verified university reviews for Indian medical students."
        canonicalUrl={`${siteConfig.siteUrl}/blog`}
      />

      <section className="relative overflow-hidden bg-linear-to-b from-[#046C4E] via-[#057A55] to-[#03543F] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#03543F]">
        <BannerBackground
          image="/collageimages/banner-7.png"
          opacity="opacity-[0.65] sm:opacity-[0.75]"
          mixBlend="mix-blend-normal"
          washGradient="from-[#046C4E]/60 via-[#046C4E]/45 to-[#046C4E]/70"
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-[#A7F3D0]" />
            Knowledge Hub & Insights
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            MBBS Abroad Research & Guides
          </h1>
          <p className="text-sm text-slate-200 max-w-2xl mx-auto">
            Authoritative, fact-checked analyses on NMC FMGL regulations, NExT exam strategies, fee transparency, and student experiences.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#057A55] text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredPosts.map((post, idx) => {
            const cardThemes = [
              "bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-[#CFE5DF]",
              "bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border-[#F0D5C8]",
              "bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border-[#CFE0EE]",
              "bg-[#EAE0D1] border-[#D8CBB8]"
            ];
            return (
            <article
              key={post.id}
              className={`rounded-3xl border overflow-hidden shadow-xs hover:shadow-xl hover:border-[#0A7866]/40 transition-all duration-300 flex flex-col justify-between ${cardThemes[idx % 4]}`}
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#046C4E]/90 backdrop-blur-xs text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                    {post.category}
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-3">
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#057A55]" />
                      {post.publishDate}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#057A55]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-extrabold text-[#046C4E] leading-snug">
                    <Link to={`/blog/${post.slug}`} className="hover:text-[#057A55] transition-colors">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0 flex items-center justify-between border-t border-slate-100 mt-4">
                <span className="text-xs font-semibold text-slate-700">By {post.author}</span>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#057A55] hover:text-[#046C4E]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#057A55]" />
                </Link>
              </div>
            </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function BlogPostPage({ onOpenLeadModal }) {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <BookOpen className="w-16 h-16 text-slate-300 mx-auto" />
        <h2 className="text-2xl font-black text-slate-900">Article Not Found</h2>
        <p className="text-sm text-slate-500">The requested article could not be located.</p>
        <Link to="/blog" className="px-5 py-2.5 bg-[#057A55] hover:bg-[#046C4E] text-white rounded-xl text-xs font-bold transition-colors">
          Return to Knowledge Hub
        </Link>
      </div>
    );
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.featuredImage,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "MH GLOBAL EDUCATION CONSULTANT",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteConfig.siteUrl}/mh-medical-logo.png`
      }
    },
    "datePublished": post.publishDate,
    "dateModified": post.lastUpdated
  };

  return (
    <div className="space-y-12 pb-16 font-sans">
      <SEOHead
        title={`${post.title} | MH GLOBAL EDUCATION CONSULTANT Insights`}
        description={post.excerpt}
        canonicalUrl={`${siteConfig.siteUrl}/blog/${post.slug}`}
        schema={articleSchema}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-8">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 flex items-center gap-2">
          <Link to="/" className="hover:text-slate-800">Home</Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-slate-800">Blog</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold truncate max-w-xs">{post.title}</span>
        </div>

        {/* Title & Meta */}
        <div className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#057A55] border border-blue-200 text-xs font-bold uppercase">
            {post.category}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-[#046C4E] leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2 border-b border-slate-200 pb-4">
            <span className="font-semibold text-slate-800">{post.author} ({post.authorRole})</span>
            <span>•</span>
            <span>Published: {post.publishDate}</span>
            <span>•</span>
            <span>Last Updated: {post.lastUpdated}</span>
            <span>•</span>
            <span className="text-[#057A55] font-medium">{post.readTime}</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden shadow-md max-h-96">
          <img src={post.featuredImage} alt={post.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
        </div>

        {/* Article Body */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-xs prose prose-slate max-w-none text-xs sm:text-sm leading-relaxed space-y-4">
          <div className="whitespace-pre-line">
            {post.content}
          </div>
        </div>

        {/* Contextual Internal Links */}
        <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-200 space-y-3 text-xs">
          <h4 className="font-extrabold text-sm text-[#046C4E]">Helpful Next Steps & Resources:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link to="/mbbs-fee-calculator" className="p-3 bg-white rounded-xl border border-blue-100 font-bold text-[#057A55] hover:text-[#046C4E] hover:border-blue-300 flex items-center justify-between transition-colors shadow-2xs">
              <span>Calculate 6-Yr Budget</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link to="/universities/international-university-of-turkic-states-uzbekistan" className="p-3 bg-white rounded-xl border border-blue-100 font-bold text-[#057A55] hover:text-[#046C4E] hover:border-blue-300 flex items-center justify-between transition-colors shadow-2xs">
              <span>IUTS Uzbekistan Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link to="/mbbs-in-uzbekistan" className="p-3 bg-white rounded-xl border border-blue-100 font-bold text-[#057A55] hover:text-[#046C4E] hover:border-blue-300 flex items-center justify-between transition-colors shadow-2xs">
              <span>MBBS Uzbekistan Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-4">
          <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" />
            Tags:
          </span>
          {post.tags.map((tag, i) => (
            <span key={i} className="text-xs font-medium px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg">
              #{tag}
            </span>
          ))}
        </div>

        <DisclaimerBanner />
      </article>
    </div>
  );
}
