/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";
import { blogPosts } from "../../data";
import PageTransition from "../ui/PageTransition";

interface BlogDetailPageProps {
  slug: string;
}

export default function BlogDetailPage({ slug }: BlogDetailPageProps) {
  const post = blogPosts.find((p) => p.slug === slug) || blogPosts[0];

  useEffect(() => {
    // Reset window scrolling
    window.scrollTo(0, 0);
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0, { immediate: true });
    }
  }, [slug]);

  if (!post) {
    return (
      <div className="py-32 text-center text-white">
        <h2 className="font-serif text-3xl">Artikel tidak ditemukan</h2>
        <a href="#/blog" className="text-accent underline mt-4 inline-block font-sans">
          Kembali ke Blog
        </a>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="w-full bg-bg-midnight pt-28 pb-20 select-text">
        <div className="max-w-4xl mx-auto px-6">
          
          {/* Back button */}
          <div className="mb-8 select-none">
            <a
              href="#/blog"
              className="text-xs uppercase font-sans tracking-widest text-[#D4AF37] hover:text-white transition-colors"
            >
              ← Kembali Ke Jurnal
            </a>
          </div>

          {/* Blog Meta Header */}
          <div className="flex flex-col space-y-4 mb-8">
            <div className="flex gap-4 items-center text-xs uppercase tracking-wider font-mono text-[#D4AF37]">
              <span>{post.category}</span>
              <span>•</span>
              <span className="text-text-muted">{post.date}</span>
            </div>
            <h1 className="font-serif text-3.5xl md:text-5.5xl text-white font-light leading-tight">
              {post.title}
            </h1>
            <div className="h-[1px] bg-accent/20 w-full" />
          </div>

          {/* Banner image */}
          <div className="aspect-[16/9] w-full overflow-hidden sharp-card mb-12 bg-bg-dark select-none">
            <img
              src={post.cover}
              alt={post.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Post Content Body */}
          <article className="font-sans text-sm md:text-base text-text-white/90 leading-loose flex flex-col space-y-6 max-w-3xl">
            <p className="font-serif text-lg md:text-xl text-[#D4AF37] leading-relaxed italic border-l-2 border-[#D4AF37] pl-6 py-1">
              {post.excerpt}
            </p>
            <p className="font-sans text-slate-300">
              {post.body}
            </p>
            <p className="font-sans text-slate-300">
              Setiap perencanaan yang dilakukan oleh studio mengacu pada orkestrasi elemen fundamental: orientasi surya, ketajaman bayangan struktural, dan kejujuran pemaparan material mentah. Kami berkolaborasi secara intens bersama pengrajin logam terbaik untuk memastikan kilau keemasan (accent gold) mampu melekat prima berdampingan dengan bentangan beton brutalist.
            </p>
            <p className="font-sans text-slate-300">
              Melalui tulisan ini, Atelier Krona mengajak segenap pencinta arsitektur tanah air untuk melihat kembali bahwa bangunan bukan sekadar unit statis penutup tapak tanah, melainkan sebuah bentuk sosiologis yang memandu interaksi manusia di dalamnya secara harmonis dan sublim.
            </p>
          </article>

          {/* Divider */}
          <div className="my-16 h-[1px] bg-accent/15 w-full select-none" />

          {/* Author footer brief */}
          <div className="flex items-center gap-6 select-none bg-bg-dark/40 border border-accent/5 p-6 sharp-card">
            <div className="w-14 h-14 bg-accent/10 border border-accent/20 rounded-none overflow-hidden flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                alt="Principal"
                className="w-full h-full object-cover filter grayscale"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-sans font-medium text-white">Atelier Krona Editorial Team</span>
              <span className="text-xs text-text-muted mt-0.5 leading-relaxed">
                Tulisan dikuratori langsung oleh divisi Principal & Creative Director, melestarikan orisinalitas riset dan kajian rancang bangun berkelanjutan.
              </span>
            </div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
