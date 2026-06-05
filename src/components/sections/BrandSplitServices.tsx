/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function BrandSplitServices() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  
  const letterKRef = useRef<HTMLDivElement>(null);
  const letterRRef = useRef<HTMLDivElement>(null);
  const letterORef = useRef<HTMLDivElement>(null);
  const letterNRef = useRef<HTMLDivElement>(null);
  const letterARef = useRef<HTMLDivElement>(null);
  
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Sync letter splits and service reveals using GSAP ScrollTrigger timeline
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%", // scroll length of performance
          scrub: 1, // smooth dragging transition
          pin: true,
          anticipatePin: 1,
        },
      });

      // Split the letters in dramatic, architectural trajectory paths
      tl.to(letterKRef.current, { xPercent: -250, yPercent: -80, rotate: -30, opacity: 0.05, ease: "none" }, 0)
        .to(letterRRef.current, { xPercent: -120, yPercent: 120, rotate: 15, opacity: 0.05, ease: "none" }, 0)
        .to(letterORef.current, { scale: 3.5, yPercent: -150, opacity: 0, ease: "none" }, 0)
        .to(letterNRef.current, { xPercent: 120, yPercent: -120, rotate: -15, opacity: 0.05, ease: "none" }, 0)
        .to(letterARef.current, { xPercent: 250, yPercent: 80, rotate: 30, opacity: 0.05, ease: "none" }, 0);

      // Fade-in and slide-up the premium services list simultaneously as the wordmark splits
      tl.to(
        servicesRef.current,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: "none",
        },
        0.15 // starts slightly after letters begin splitting
      );

      // Stagger elements inside services list for aesthetic rhythmic entry
      tl.from(
        ".service-row-anim",
        {
          opacity: 0,
          y: 40,
          stagger: 0.08,
          ease: "none",
        },
        0.3
      );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const services = [
    {
      num: "01",
      title: "Architectural Curation",
      desc: "Perancangan residensial premium bertumpu pada tata ruang monolitik, kejujuran struktural, dan sirkulasi alami terpadu.",
      focus: "Mansion, Courtyard Pavilions, Cliffside Estates",
    },
    {
      num: "02",
      title: "Metropolitan Monoliths",
      desc: "Menghadirkan bangunan komersial, kantor pusat, dan paviliun publik yang berdiri sebagai ikon kontemporer yang abadi.",
      focus: "Corporate Headquarters, Art Galleries, Public Pavilions",
    },
    {
      num: "03",
      title: "Luxury Sculpted Interiors",
      desc: "Restorasi dan adaptasi tata ruang interior berkombinasi palet warna deep midnight blue bersanding dengan aksen kuningan marmer emas.",
      focus: "Private Lounges, Executive Suites, Bespoke Sceneries",
    },
  ];

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-bg-midnight"
      style={{ height: "250vh" }} // Provides the scroll runway for pinning
    >
      {/* Sticky Frame viewport locked */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-6 md:px-12"
      >
        {/* Subtle grid background matrix design mapping digital drafts */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />

        {/* Brand massive floating wordmark ready to split */}
        <div className="absolute inset-x-0 mx-auto flex items-center justify-center text-center select-none pointer-events-none z-10">
          <div className="flex font-serif text-[12vw] md:text-[10vw] font-light text-white tracking-[0.1em] md:tracking-[0.2em] leading-none text-center">
            <div ref={letterKRef} className="will-change-transform inline-block">K</div>
            <div ref={letterRRef} className="will-change-transform inline-block">R</div>
            <div ref={letterORef} className="will-change-transform inline-block text-accent">O</div>
            <div ref={letterNRef} className="will-change-transform inline-block">N</div>
            <div ref={letterARef} className="will-change-transform inline-block">A</div>
          </div>
        </div>

        {/* Revealed Core Services panel */}
        <div
          ref={servicesRef}
          className="relative max-w-5xl w-full z-20 opacity-0 scale-[0.97] translate-y-12 transition-all duration-300 pointer-events-auto"
        >
          <div className="flex flex-col space-y-6 md:space-y-10">
            {/* Split Title header */}
            <div className="flex flex-col space-y-2 text-center md:text-left">
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-accent">
                STUDIO KEAHLIAN
              </span>
              <h3 className="font-serif text-3xl md:text-5xl text-white font-light">
                Manifestasi Layanan & Solusi
              </h3>
            </div>

            {/* Aesthetic scroll items list */}
            <div className="flex flex-col divide-y divide-accent/10 border-t border-b border-accent/10">
              {services.map((svc) => (
                <div
                  key={svc.num}
                  className="service-row-anim group py-6 md:py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-12 hover:bg-bg-light/40 transition-colors duration-300 md:px-4"
                >
                  <div className="flex items-baseline gap-6 md:gap-8 text-left max-w-2xl">
                    <span className="font-mono text-xs md:text-sm text-accent font-medium select-none">
                      {svc.num}
                    </span>
                    <div className="flex flex-col space-y-2">
                      <h4 className="font-serif text-xl md:text-2xl text-white group-hover:text-accent transition-colors duration-300 font-light">
                        {svc.title}
                      </h4>
                      <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed max-w-xl">
                        {svc.desc}
                      </p>
                    </div>
                  </div>

                  {/* Aesthetic project focus display */}
                  <div className="md:text-right flex flex-col pl-12 md:pl-0">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-text-muted">
                      Fokus Utama
                    </span>
                    <span className="text-xs text-white/90 font-sans tracking-wide mt-1 italic font-light">
                      {svc.focus}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center md:justify-start pt-2">
              <a
                href="#/projects"
                className="text-xs uppercase font-sans tracking-[0.25em] text-accent hover:text-accent-hover transition-colors inline-block"
              >
                PROYEK KAMI SELENGKAPNYA —
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
