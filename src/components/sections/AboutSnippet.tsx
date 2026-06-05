/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function AboutSnippet() {
  const revealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (customDelay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: customDelay,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section className="bg-bg-dark py-16 md:py-32 px-6 md:px-12 border-t border-b border-accent/5 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        
        {/* Left Column - Text Details */}
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={0}
          className="flex flex-col space-y-6"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] text-accent font-mono">
            TENTANG KAMI
          </span>
          <h2 className="font-serif text-3.5xl md:text-[48px] text-white font-light leading-tight">
            Arsitektur yang<br />berfungsi dan bertahan.
          </h2>
          <p className="font-sans text-sm md:text-base text-text-muted leading-relaxed max-w-md">
            KRONA adalah firma konsultan arsitektur terkemuka lintas nusantara. Kami mendedikasikan pengerjaan struktural untuk melahirkan ruang tinggal yang sepenuhnya fungsional, bernilai estetika tinggi, dan memancarkan jiwa — mulai dari residensial premium hingga kompleks komersial urban.
          </p>
          <div className="pt-2">
            <a
              href="#/about"
              className="text-sm font-sans tracking-wide text-accent hover:text-accent-hover underline underline-offset-4 decoration-accent/45 transition-colors inline-flex items-center gap-2 group"
            >
              Pelajari lebih lanjut <span className="group-hover:translate-x-1.5 transition-transform duration-300">→</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column - Premium Image */}
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={0.15} // Staggered by 0.15s
          className="relative aspect-[4/5] overflow-hidden sharp-card"
        >
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
            alt="Atelier Krona Architectural Manifesto Detail"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-midnight/35 to-transparent pointer-events-none" />
        </motion.div>

      </div>
    </section>
  );
}
