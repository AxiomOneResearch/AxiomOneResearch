"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  ShieldCheck,
} from "lucide-react";
import type { BlogPost } from "@/lib/types/blog";
import { formatBlogDate, resolveBlogMediaUrl } from "@/lib/types/blog";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";

interface ModernBlogArticleProps {
  post: BlogPost;
  allPosts: BlogPost[];
  slug: string;
}

export default function ModernBlogArticle({ post, allPosts, slug }: ModernBlogArticleProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterPending, setNewsletterPending] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const tocItems = React.useMemo(() => {
    const list: { id: string; label: string }[] = [];

    (post.structuredSections ?? []).forEach((sec) => {
      list.push({ id: sec.id, label: sec.heading });
    });

    if (post.limitations && post.limitations.length > 0) {
      list.push({ id: "section-limitations", label: "Research Scope & Limitations" });
    }

    if (post.conclusion) {
      list.push({ id: "section-conclusion", label: "Conclusion & Research Summary" });
    }

    list.push({ id: "section-ruo", label: "RUO Compliance Notice" });

    if (post.faqs && post.faqs.length > 0) {
      list.push({ id: "section-faqs", label: "Frequently Asked Questions" });
    }

    if (post.references && post.references.length > 0) {
      list.push({ id: "section-references", label: "Primary References" });
    }

    return list;
  }, [post]);

  useEffect(() => {
    const handleScroll = () => {
      const items = tocItems.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }));

      const activationThreshold =
        typeof window !== "undefined"
          ? Math.max(180, window.innerHeight * 0.38)
          : 180;

      for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i];
        if (item.el) {
          const rect = item.el.getBoundingClientRect();
          if (rect.top <= activationThreshold) {
            setActiveSectionId(item.id);
            return;
          }
        }
      }

      if (tocItems[0]) {
        setActiveSectionId(tocItems[0].id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tocItems]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 104;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || newsletterPending) return;

    setNewsletterPending(true);
    setNewsletterError("");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("subscribe failed");
      setNewsletterSubscribed(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSubscribed(false), 5000);
    } catch {
      setNewsletterError("Something went wrong. Please try again.");
    } finally {
      setNewsletterPending(false);
    }
  };

  const relatedPosts = React.useMemo(() => {
    const matching = allPosts.filter(
      (p) => (p.slug ?? p.id) !== slug && p.category?.toLowerCase() === post.category?.toLowerCase()
    );
    const fallbacks = allPosts.filter(
      (p) => (p.slug ?? p.id) !== slug && !matching.some((m) => m.id === p.id)
    );
    return [...matching, ...fallbacks].slice(0, 3);
  }, [allPosts, post.category, slug]);

  const imageUrl = resolveBlogMediaUrl(post.featuredImage) || "/assets/axiom-blog-spps.jpg";
  const imageAlt =
    typeof post.featuredImage === "object" && post.featuredImage !== null && post.featuredImage.alt
      ? post.featuredImage.alt
      : post.title;
  const leadParagraph = post.shortAnswer || post.introScope || post.excerpt || "";
  const secondaryIntro = post.shortAnswer && post.introScope ? post.introScope : null;

  return (
    <div className="min-h-screen bg-[#060B18] text-white font-caviar">
      {/* ===================================================================== */}
      {/* 1. BREADCRUMB BAR                                                     */}
      {/* ===================================================================== */}
      <div className="border-b border-white/10 bg-[#060B18]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Research Archive", href: "/blog" },
              ...(post.category ? [{ label: post.category }] : []),
            ]}
          />
          <Link
            href="/blog"
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 hover:text-[#60A5FA] transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Monographs</span>
          </Link>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. CENTERED EDITORIAL HEADER & WIDE FEATURED PHOTO                    */}
      {/* ===================================================================== */}
      <header className="pt-10 sm:pt-14 pb-8 px-4 sm:px-6 lg:px-8 bg-[#060B18]">
        <div className="max-w-3xl mx-auto text-center">
          {post.category && (
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#60A5FA] mb-4">
              {post.category}
            </p>
          )}

          <h1 className="font-butler text-3xl sm:text-5xl lg:text-[54px] font-normal text-white leading-[1.06] tracking-[-0.015em] mb-5">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-6 font-normal">
              {post.excerpt}
            </p>
          )}

          {/* Centered Byline */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-400 mb-5">
            <span>
              By <strong className="text-white font-semibold">Axiom One Science Desk</strong>
            </span>
            {post.publishedAt && (
              <>
                <span className="text-white/25">&middot;</span>
                <span>{formatBlogDate(post.publishedAt)}</span>
              </>
            )}
            {post.readTime && (
              <>
                <span className="text-white/25">&middot;</span>
                <span>{post.readTime}</span>
              </>
            )}
          </div>

          {/* Compact Editorial RUO Note */}
          <div className="inline-block rounded-[4px] bg-[#181C24] border border-white/15 px-4 py-1.5 text-[11px] text-slate-300">
            Research Monograph: Strictly for laboratory in-vitro scientific reference only.
          </div>
        </div>

        {/* Full-Width Featured Photo + Caption */}
        <div className="max-w-5xl mx-auto mt-9 sm:mt-11">
          <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-white/10 bg-[#0A1120] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <img
              src={imageUrl}
              alt={imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-2.5 text-xs text-slate-400">
            {imageAlt}
          </p>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* 3. TWO-COLUMN JOURNAL ARTICLE BODY                                    */}
      {/* ===================================================================== */}
      <article className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#060B18]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Meta Rail */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6 order-2 lg:order-1 pt-6 lg:pt-0 border-t lg:border-t-0 border-white/10">
            <div className="space-y-1.5 pb-5 border-b border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#60A5FA]">
                Research Editorial Desk
              </p>
              <p className="text-sm font-bold text-white">Axiom One Chemistry</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Peptide synthesis &amp; analytical QA
              </p>

              <div className="pt-3 space-y-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 text-xs text-slate-300 hover:text-[#60A5FA] transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied story link</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#60A5FA]" />
                      <span>Copy monograph link</span>
                    </>
                  )}
                </button>

                <Link
                  href="/certificates"
                  className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-[#60A5FA] transition-colors"
                >
                  <span>Verify batch COA</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA]" />
                </Link>

                <Link
                  href="/shop"
                  className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-[#60A5FA] transition-colors"
                >
                  <span>Browse catalog</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA]" />
                </Link>
              </div>
            </div>

            {/* Compact Outline Navigation */}
            {tocItems.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  In This Monograph
                </p>
                <nav className="space-y-1.5">
                  {tocItems.map((item) => {
                    const isActive = activeSectionId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`block text-left text-xs leading-snug transition-colors cursor-pointer ${
                          isActive
                            ? "text-[#60A5FA] font-semibold"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            )}
          </aside>

          {/* Right Main Editorial Prose Column */}
          <div className="lg:col-span-8 lg:col-start-5 space-y-6 order-1 lg:order-2">
            {leadParagraph && (
              <p className="text-base sm:text-[17px] text-slate-100 leading-[1.82] first-letter:float-left first-letter:font-butler first-letter:text-5xl sm:first-letter:text-6xl first-letter:leading-[0.82] first-letter:mr-3 first-letter:mt-1 first-letter:text-white">
                {leadParagraph}
              </p>
            )}

            {secondaryIntro && (
              <p className="text-base sm:text-[17px] text-slate-300 leading-[1.8]">
                {secondaryIntro}
              </p>
            )}

            {/* Key Takeaways Callout */}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="my-8 rounded-lg bg-[#181C24] border border-white/15 border-l-4 border-l-[#2563EB] p-5 sm:p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#60A5FA] mb-3">
                  Key Analytical Takeaways
                </p>
                <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed list-disc pl-4">
                  {post.keyTakeaways.map((item, idx) => (
                    <li key={idx}>{item.text}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Structured Sections */}
            {(post.structuredSections ?? []).map((section) => (
              <section key={section.id} id={section.id} className="pt-6 space-y-5">
                <h2 className="font-butler text-2xl sm:text-[30px] font-normal text-white leading-tight">
                  {section.heading}
                </h2>

                {section.content && (
                  <p className="text-base text-slate-300 leading-[1.8]">{section.content}</p>
                )}

                {(section.subsections ?? []).map((sub, subIdx) => (
                  <div key={subIdx} className="space-y-2">
                    <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#93C5FD]">
                      {sub.heading}
                    </h3>
                    <p className="text-base text-slate-300 leading-[1.8]">{sub.content}</p>
                  </div>
                ))}
              </section>
            ))}

            {/* Research Scope & Limitations */}
            {post.limitations && post.limitations.length > 0 && (
              <section id="section-limitations" className="pt-6 space-y-3">
                <h2 className="font-butler text-2xl sm:text-[28px] font-normal text-white leading-tight">
                  Research Scope &amp; Limitations
                </h2>
                <ul className="space-y-2 text-sm sm:text-base text-slate-300 leading-relaxed list-disc pl-5">
                  {post.limitations.map((lim, idx) => (
                    <li key={idx}>{lim}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Conclusion */}
            {post.conclusion && (
              <section id="section-conclusion" className="pt-6 space-y-3">
                <h2 className="font-butler text-2xl sm:text-[28px] font-normal text-white leading-tight">
                  Conclusion &amp; Research Summary
                </h2>
                <p className="text-base text-slate-300 leading-[1.8]">{post.conclusion}</p>
              </section>
            )}

            {/* FAQs */}
            {post.faqs && post.faqs.length > 0 && (
              <section id="section-faqs" className="pt-8 space-y-4">
                <h2 className="font-butler text-2xl sm:text-[28px] font-normal text-white leading-tight">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-2.5">
                  {post.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-lg bg-[#181C24] border border-white/15 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white hover:text-[#60A5FA] transition-colors cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#60A5FA] shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Primary Scientific References */}
            {post.references && post.references.length > 0 && (
              <section id="section-references" className="pt-6 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#60A5FA]">
                  Primary Scientific References
                </h3>
                <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-400">
                  {post.references.map((ref, idx) => (
                    <li key={idx}>
                      {ref.citationText}
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-1.5 text-[#60A5FA] hover:underline"
                        >
                          [Source]
                        </a>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Bottom Editorial RUO Attribution Note (Matches Harbor Ledger footnote) */}
            <div
              id="section-ruo"
              className="mt-10 pt-6 border-t border-white/15 space-y-2 text-xs text-slate-400 leading-relaxed"
            >
              <p className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                <span>
                  {post.ruoStatement ||
                    "Axiom One Research monographs are published strictly for qualified laboratory personnel and academic in-vitro reference. Compounds discussed are not approved for human or veterinary diagnostic or therapeutic use."}{" "}
                  <Link href="/certificates" className="text-[#60A5FA] underline hover:text-white">
                    Inspect published batch COAs
                  </Link>
                  .
                </span>
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* ===================================================================== */}
      {/* 4. KEEP READING — "THERE'S MORE TO THE RESEARCH."                     */}
      {/* ===================================================================== */}
      {relatedPosts.length > 0 && (
        <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#0A1120] border-t border-white/10">
          <div className="max-w-5xl mx-auto">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#60A5FA] mb-1.5">
              KEEP READING
            </p>
            <h2 className="font-butler text-2xl sm:text-4xl font-normal text-white mb-8">
              There&apos;s more to the research.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {relatedPosts.map((rel) => {
                const relImg = resolveBlogMediaUrl(rel.featuredImage) || "/assets/axiom-blog-spps.jpg";
                return (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug ?? rel.id}`}
                    className="group flex flex-col"
                  >
                    <div className="relative w-full aspect-[16/10] rounded-md overflow-hidden border border-white/10 bg-[#060B18] mb-4">
                      <img
                        src={relImg}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>

                    {rel.category && (
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#60A5FA] mb-1.5">
                        {rel.category}
                      </span>
                    )}

                    <h3 className="font-butler text-xl font-normal text-white group-hover:text-[#60A5FA] leading-snug transition-colors mb-2">
                      {rel.title}
                    </h3>

                    {rel.excerpt && (
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2 mb-3">
                        {rel.excerpt}
                      </p>
                    )}

                    <div className="mt-auto text-[11px] text-slate-400">
                      <span className="block font-semibold text-slate-200">
                        By Axiom One Science Desk
                      </span>
                      <span>
                        {rel.publishedAt ? formatBlogDate(rel.publishedAt) : "Research Archive"}
                        {rel.readTime ? ` · ${rel.readTime}` : ""}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ===================================================================== */}
      {/* 5. THE RESEARCH DISPATCH NEWSLETTER STRIP                             */}
      {/* ===================================================================== */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#060B18] border-t border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
              <Mail className="w-3.5 h-3.5" />
              <span>THE RESEARCH DISPATCH</span>
            </div>
            <h2 className="font-butler text-3xl sm:text-4xl font-normal text-white leading-[1.08]">
              A little more informed.
              <span className="block italic text-[#60A5FA]">Before your next assay.</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
              Analytical HPLC notes, synthesis briefs, and batch verification updates delivered
              straight to your laboratory inbox.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleNewsletterSubmit} className="space-y-2.5">
              <label
                htmlFor="article-dispatch-email"
                className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-300"
              >
                Your email address
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="article-dispatch-email"
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="researcher@institution.edu"
                  className="flex-1 px-4 py-3 rounded-[4px] bg-[#181C24] border border-white/15 focus:border-[#2563EB] text-sm text-white placeholder:text-slate-400 outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={newsletterPending}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[4px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <span>{newsletterPending ? "Submitting..." : "Count me in"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {newsletterSubscribed ? (
                <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Thank you. You are subscribed to The Research Dispatch.</span>
                </p>
              ) : newsletterError ? (
                <p className="text-xs text-red-400 font-semibold">{newsletterError}</p>
              ) : (
                <p className="text-[11px] text-slate-400">
                  Strictly research-grade technical updates. Unsubscribe anytime.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. MASTER FOOTER                                                      */}
      {/* ===================================================================== */}
      <Footer />
    </div>
  );
}
