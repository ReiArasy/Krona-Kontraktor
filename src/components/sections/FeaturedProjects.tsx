/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../../data";
import ProjectCard from "../project/ProjectCard";

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP ScrollTrigger reveal sequence
    const ctx = gsap.context(() => {
      gsap.from(".featured-card shadow-wrap", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridContainerRef.current,
          start: "top 78%",
          toggleActions: "play none none none"
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Filter 3 key featured projects to form our asymmetry
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section
      ref={sectionRef}
      className="bg-bg-midnight py-16 md:py-32 px-6 md:px-12 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-12 md:space-y-16">
        
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col space-y-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-accent font-mono">
              PROYEK PILIHAN
            </span>
            <h2 className="font-serif text-3.5xl md:text-[48px] text-white font-light leading-tight">
              Karya-Karya Arsitektur Terpilih
            </h2>
          </div>
          <div className="pt-2">
            <a
              href="#/projects"
              className="text-sm font-sans tracking-wide text-accent hover:text-accent-hover underline underline-offset-4 decoration-accent/45 transition-colors group inline-flex items-center gap-2"
            >
              Lihat semua proyek{" "}
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>

        {/* Asymmetric 3-Project Grid */}
        {featured.length >= 3 ? (
          <div
            ref={gridContainerRef}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
          >
            {/* Left large card: columns 1 to 7 (7fr), 3/4 aspect ratio */}
            <div className="md:col-span-7 featured-card shadow-wrap">
              <ProjectCard project={featured[0]} aspectClass="aspect-[3/4]" />
            </div>

            {/* Right stack: columns 8 to 12 (5fr), 4/3 aspect ratio */}
            <div className="md:col-span-5 flex flex-col space-y-8">
              <div className="featured-card shadow-wrap">
                <ProjectCard project={featured[1]} aspectClass="aspect-[4/3]" />
              </div>
              <div className="featured-card shadow-wrap">
                <ProjectCard project={featured[2]} aspectClass="aspect-[4/3]" />
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center text-text-muted">Proyekpilihan sedang dipersiapkan.</div>
        )}

      </div>
    </section>
  );
}
