/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type StatItem = {
  value: number;
  suffix: string;
  label: string;
};

export default function StatsCounter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const stats: StatItem[] = [
    { value: 12, suffix: "+", label: "Tahun Pengalaman" },
    { value: 150, suffix: "+", label: "Proyek Selesai" },
    { value: 3, suffix: "", label: "Kota Aktif" },
    { value: 100, suffix: "%", label: "Komitmen Kualitas" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((stat, i) => {
        const el = statRefs.current[i];
        if (!el) return;

        // Initialize display to zero
        const valObj = { val: 0 };

        gsap.to(valObj, {
          val: stat.value,
          duration: 2.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            if (el) {
              el.innerText = Math.floor(valObj.val).toString();
            }
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-bg-dark py-20 px-6 md:px-12 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 text-center md:text-left">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex flex-col space-y-2 select-none">
              <div className="font-serif text-5xl md:text-[72px] text-white font-light flex items-center justify-center md:justify-start">
                {/* Number element animated by GSAP */}
                <span
                  ref={(el) => {
                    statRefs.current[i] = el;
                  }}
                  className="font-light"
                >
                  0
                </span>
                <span className="text-accent font-light">{stat.suffix}</span>
              </div>
              <span className="font-sans text-[11px] md:text-xs text-text-muted uppercase tracking-[0.18em] font-medium block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
