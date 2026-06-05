/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function CTAStrip() {
  return (
    <section className="bg-accent w-full py-16 md:py-24 text-center px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto flex flex-col items-center space-y-8 select-none">
        
        {/* Editorial Heading */}
        <h2 className="font-serif text-3.5xl md:text-[40px] text-white font-light tracking-wide leading-tight">
          Siap memulai proyek Anda?
        </h2>
        
        <p className="font-sans text-xs md:text-sm text-white/90 max-w-md tracking-wider leading-relaxed">
          Hubungi kami hari ini untuk mengkonsultasikan ide, gagasan konstruktif, dan merancang mahakarya ruang Anda bersama desainer utama kami.
        </p>

        {/* Outline Gold/White Button */}
        <div className="pt-2">
          <a
            href="#/contact"
            className="inline-block px-8 py-3.5 border border-white text-white font-sans text-xs uppercase tracking-[0.25em] font-medium transition-all duration-300 hover:bg-white hover:text-[#02060F] outline-none sharp-card"
          >
            Hubungi Kami →
          </a>
        </div>

      </div>
    </section>
  );
}
