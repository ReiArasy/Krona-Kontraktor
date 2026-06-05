/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { blogPosts, BlogPost } from "../../data";
import PageTransition from "../ui/PageTransition";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");

  const categories = ["Semua", "Kritik Arsitektur", "Wawasan Desain"];

  const filteredPosts = blogPosts.filter((post) => {
    if (activeCategory === "Semua") return true;
    return post.category === activeCategory;
  });

  return (
    <PageTransition>
      <div className="w-full bg-bg-midnight pt-28 pb-20">
        
        {/* Editorial Heading */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 flex flex-col space-y-4 select-none">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-mono">
            LOG ARSIP JURNAL _ KRONA
          </span>
          <h1 className="font-serif text-4.5xl md:text-7xl text-white font-extralight tracking-tight leading-none">
            Manifes Literasi <br />
            <span className="text-accent italic font-light">Arsitektural.</span>
          </h1>
          <p className="font-sans text-xs md:text-sm text-text-muted max-w-sm leading-relaxed">
            Membagikan kritik, gagasan, dan telaah materialitas fisik yang mendasari proses kreatif di balik pengerjaan kami.
          </p>
        </div>

        {/* Categories Tab selector */}
        <div className="border-b border-accent/10 py-2 mb-12 select-none">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center">
            <div className="flex space-x-8 md:space-x-12 overflow-x-auto scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative py-2 font-sans text-xs md:text-[13px] uppercase tracking-widest transition-all focus:outline-none ${
                    activeCategory === cat ? "text-white font-medium" : "text-text-muted hover:text-white"
                  }`}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.div
                      layoutId="blogUnderline"
                      className="absolute bottom-0 left-0 w-full h-[1px] bg-accent"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Post List */}
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, scale: 0.98, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -15 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col space-y-6 group"
                  >
                    <a
                      href={`#/blog/${post.slug}`}
                      className="aspect-[16/10] overflow-hidden sharp-card bg-bg-dark relative block"
                    >
                      <img
                        src={post.cover}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-bg-midnight/35 to-transparent" />
                    </a>

                    <div className="flex flex-col space-y-3">
                      <div className="flex gap-4 items-center text-[10px] uppercase tracking-wider font-mono text-accent">
                        <span>{post.category}</span>
                        <span>•</span>
                        <span className="text-text-muted">{post.date}</span>
                      </div>
                      <h2 className="font-serif text-2xl md:text-3xl text-white group-hover:text-accent transition-colors font-light leading-tight">
                        <a href={`#/blog/${post.slug}`}>{post.title}</a>
                      </h2>
                      <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed max-w-xl">
                        {post.excerpt}
                      </p>
                      <div className="pt-2">
                        <a
                          href={`#/blog/${post.slug}`}
                          className="text-xs uppercase font-sans tracking-[0.2em] text-accent hover:text-accent-hover inline-flex items-center gap-1.5"
                        >
                          BACA SEUTUHNYA <span>→</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="py-20 text-center text-text-muted font-serif italic text-lg select-none">
              Belum ada artikel di bawah kategori ini.
            </div>
          )}
        </div>

      </div>
    </PageTransition>
  );
}
