/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../../data";
import PageTransition from "../ui/PageTransition";

interface ProjectDetailPageProps {
  slug: string;
}

export default function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);

  // Find active project
  const project = projects.find((p) => p.slug === slug) || projects[0];

  // Find next project
  const nextProject = projects.find((p) => p.slug === project.nextSlug) || projects[0];

  useEffect(() => {
    // Scroll automatically to top on mount
    window.scrollTo(0, 0);
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0, { immediate: true });
    }

    const ctx = gsap.context(() => {
      // 1. Parallax Scrub on Hero Image
      if (heroImgRef.current && heroRef.current) {
        gsap.to(heroImgRef.current, {
          yPercent: 20, // luxurious slow travel
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 2. Animated reveal pattern on content blocks
      const reveals = gsap.utils.toArray(".trigger-reveal-anim");
      reveals.forEach((el: any) => {
        gsap.from(el, {
          opacity: 0,
          y: 60,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        });
      });
    }, pageRef);

    // Refresh ScrollTrigger to recalculate page metrics
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      ctx.revert();
    };
  }, [slug, project]);

  if (!project) {
    return (
      <div className="py-32 text-center text-white">
        <h2 className="font-serif text-3xl">Proyek tidak ditemukan</h2>
        <a href="#/projects" className="text-accent underline mt-4 inline-block font-sans">
          Kembali ke Proyek
        </a>
      </div>
    );
  }

  return (
    <PageTransition>
      <div ref={pageRef} className="w-full bg-bg-midnight overflow-hidden select-text">
        
        {/* Immersive 100vh Hero Section */}
        <div
          ref={heroRef}
          className="relative w-full h-screen overflow-hidden bg-bg-dark flex flex-col justify-end"
        >
          {/* Scroll Parallax Image Container */}
          <div className="absolute inset-0 w-full h-full select-none pointer-events-none">
            <img
              ref={heroImgRef}
              src={project.cover}
              alt={project.title}
              className="w-full h-[120%] object-cover absolute top-[-10%]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-midnight via-bg-midnight/30 to-[#02060F]/45" />
          </div>

          {/* Bottom aligned Typography block */}
          <div className="relative pb-16 px-6 md:px-12 w-full max-w-7xl mx-auto z-10 select-none">
            <div className="flex flex-col space-y-3 max-w-2xl text-left">
              <span className="text-[12px] uppercase tracking-[0.25em] text-accent font-mono font-medium">
                {project.category}
              </span>
              <h1 className="font-serif text-4.5xl md:text-[64px] text-white leading-[1.1] font-light">
                {project.title}
              </h1>
              <div className="h-[1px] bg-accent/20 w-1/4 my-2" />
              <p className="font-sans text-xs md:text-sm text-white/70 flex gap-4 uppercase tracking-[0.15em]">
                <span>Tahun: {project.year}</span>
                <span>•</span>
                <span>Lokasi: {project.location}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Full-width Project Meta Strip */}
        <div className="w-full bg-bg-dark/80 backdrop-blur-sm border-t border-b border-accent/10 py-8 z-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center select-none">
              
              <div className="flex flex-col space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-text-muted">
                  Lokasi
                </span>
                <span className="text-sm md:text-base text-white tracking-wide font-sans">
                  {project.location}
                </span>
              </div>

              <div className="flex flex-col space-y-1 border-l border-accent/10">
                <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-text-muted">
                  Tahun
                </span>
                <span className="text-sm md:text-base text-white tracking-wide font-sans">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-col space-y-1 border-l border-accent/10">
                <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-text-muted">
                  Tipe
                </span>
                <span className="text-sm md:text-base text-white tracking-wide font-sans">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-col space-y-1 border-l border-accent/10">
                <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-text-muted">
                  Status
                </span>
                <span className="text-sm md:text-base text-accent tracking-wide font-sans italic">
                  {project.status}
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Narrative Flow Pattern: Scattered Premium Modern Magazine Layout Spreads */}
        <div className="py-16 md:py-28 lg:py-36 px-6 md:px-12 max-w-7xl mx-auto space-y-24 md:space-y-40 lg:space-y-56">
          
          {/* SPREAD 1: Plate 1 (Large Cover Detail) on LEFT, Narrative Texts on RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Left side: Dominant Portrait/Large Image Detail */}
            <div className="lg:col-span-7 trigger-reveal-anim">
              <div className="overflow-hidden aspect-[4/5] md:aspect-[3/4] bg-bg-dark relative group sharp-card shadow-2xl">
                <img
                  src={project.cover}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-[800ms] hover:scale-103"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-accent/90 text-bg-midnight font-mono text-[9px] uppercase tracking-widest px-2.5 py-1">
                  PLATE 01 — FASAD UTAMA
                </div>
              </div>
            </div>

            {/* Right side: Lead Context Block */}
            <div className="lg:col-span-5 flex flex-col space-y-6 text-left trigger-reveal-anim lg:pl-6">
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#D4AF37] block mt-4 lg:mt-0">
                KONSEP & IDEOLOGI DESAIN
              </span>
              <h2 className="font-serif text-2xl md:text-3.5xl text-white font-light leading-tight">
                Refleksi Ruang & Estetika Sublim
              </h2>
              <p className="font-serif text-lg md:text-xl text-white/95 leading-relaxed italic font-light border-l border-[#D4AF37]/50 pl-4">
                {project.description}
              </p>
              <div className="h-[1px] bg-accent/20 w-16" />
              <p className="font-sans text-sm md:text-base text-text-muted leading-loose">
                {project.body}
              </p>
            </div>

          </div>

          {/* SPREAD 2: Majestic Centered Detail (Large Image in Center with Centered Pullquote Below) */}
          {project.images && project.images[0] && (
            <div className="max-w-5xl mx-auto space-y-12 md:space-y-16">
              
              {/* Centered Image Plate */}
              <div className="trigger-reveal-anim overflow-hidden aspect-[16/10] md:aspect-[21/9] bg-bg-dark relative sharp-card shadow-2xl">
                <img
                  src={project.images[0]}
                  alt="Pencahayaan Fasad"
                  className="w-full h-full object-cover transition-transform duration-[800ms] hover:scale-103"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-accent/90 text-bg-midnight font-mono text-[9px] uppercase tracking-widest px-2.5 py-1">
                  PLATE 02 — PERSPEKTIF SPASIAL
                </div>
              </div>

              {/* Centered Pullquote & Citation */}
              {project.quote && (
                <div className="trigger-reveal-anim max-w-3xl mx-auto text-center relative py-6 px-4 select-none">
                  <span className="block font-serif text-7xl text-[#D4AF37]/10 leading-none h-4 -mb-2">“</span>
                  <p className="font-serif text-xl md:text-2.5xl text-[#D4AF37] italic font-light leading-relaxed">
                    {project.quote}
                  </p>
                  <cite className="font-sans text-[10px] uppercase tracking-[0.25em] text-text-muted mt-6 block not-italic">
                    — Klien Utama / Peninjau Lapangan
                  </cite>
                  <div className="w-12 h-[1px] bg-[#D4AF37]/30 mx-auto mt-6" />
                </div>
              )}

            </div>
          )}

          {/* SPREAD 3: Alternating Reversed Spread (Specs and Semiotics on LEFT, Plate 3 on RIGHT) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Left side: Specification Card & Semiotics text */}
            <div className="lg:col-span-5 space-y-10 lg:pr-6 order-2 lg:order-1 trigger-reveal-anim">
              
              {/* Specification Card */}
              <div className="border border-accent/10 p-6 md:p-8 bg-bg-dark/40 sharp-card shadow-lg">
                <span className="font-mono text-[10px] text-[#D4AF37] tracking-widest block uppercase mb-4 text-left">
                  SPESIFIKASI KURATORIAL
                </span>
                <div className="text-xs flex flex-col space-y-3 font-sans">
                  <p className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-text-muted">Material Pokok:</span>
                    <span className="text-white font-medium">Beton Monolitik Brut</span>
                  </p>
                  <p className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-text-muted">Sertifikasi & Aset:</span>
                    <span className="text-white font-medium">Logam Kuningan Emas</span>
                  </p>
                  <p className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-text-muted">Ventilasi Ruang:</span>
                    <span className="text-white font-medium">Pasif Aliran Udara Mandiri</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-text-muted">Akurasi Tapak:</span>
                    <span className="text-white font-medium font-sans">Kurasi Lanskap Tropis</span>
                  </p>
                </div>
              </div>

              {/* Subtext Curation Frame */}
              <div className="flex flex-col space-y-4 text-left">
                <h4 className="font-serif text-lg text-white font-light tracking-wide uppercase">
                  Integrasi & Konteks Semiotik
                </h4>
                <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed">
                  Membangun ruang hidup premium tidak pernah tentang memotong lingkungan sekitarnya, melainkan merajut batasan tapak fisik dengan estetika lokal berkelanjutan demi fungsionalitas murni abadi.
                </p>
              </div>

            </div>

            {/* Right side: Detailed Materiality/Landscape Image */}
            <div className="lg:col-span-7 order-1 lg:order-2 trigger-reveal-anim">
              <div className="overflow-hidden aspect-[4/3] md:aspect-[16/10] bg-bg-dark relative sharp-card shadow-xl">
                <img
                  src={project.images && project.images[1] ? project.images[1] : project.cover}
                  alt="Komposisi Materialitas"
                  className="w-full h-full object-cover transition-transform duration-[800ms] hover:scale-103"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-accent/90 text-bg-midnight font-mono text-[9px] uppercase tracking-widest px-2.5 py-1">
                  PLATE 03 — DETAIL MATERIALITAS
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* NEXT PROJECT INTEGRATION (Immersive full-width hover banner) */}
        {nextProject && (
          <a
            href={`#/projects/${nextProject.slug}`}
            className="group relative w-full h-[60vh] flex flex-col items-center justify-center text-center overflow-hidden border-t border-accent/15 block"
          >
            {/* Background next cover */}
            <div className="absolute inset-0 w-full h-full select-none pointer-events-none overflow-hidden">
              <img
                src={nextProject.cover}
                alt={nextProject.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-bg-midnight/65 group-hover:bg-bg-midnight/55 transition-all duration-500 ease-out" />
            </div>

            {/* Typography centered overlay */}
            <div className="relative z-10 flex flex-col space-y-4 max-w-xl mx-auto px-6 select-none">
              <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-mono">
                PROYEK BERIKUTNYA
              </span>
              <h4 className="font-serif text-4xl md:text-[56px] text-white leading-tight font-extralight group-hover:tracking-wide transition-all duration-500">
                {nextProject.title}
              </h4>
              <div className="pt-4 flex items-center justify-center text-[13px] text-white/80 uppercase tracking-widest font-sans font-light gap-2">
                Jelajahi Projek <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </div>
            </div>
          </a>
        )}

      </div>
    </PageTransition>
  );
}
