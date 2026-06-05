/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "../../data";
import ProjectCard from "../project/ProjectCard";
import PageTransition from "../ui/PageTransition";

type CategoryFilter = "Semua" | "Residensial" | "Komersial" | "Publik" | "Interior";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Semua");

  const categories: CategoryFilter[] = ["Semua", "Residensial", "Komersial", "Publik", "Interior"];

  // Filter project lists
  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "Semua") return true;
    return project.category === activeCategory;
  });

  const handleCategoryChange = (category: CategoryFilter) => {
    setActiveCategory(category);
  };

  return (
    <PageTransition>
      <div className="w-full bg-bg-midnight pt-28 pb-20">
        
        {/* Editorial Title Banner — Extremely Minimalist & Premium */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 select-none text-left">
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#D4AF37] font-mono block mb-1">
            PORTFOLIO
          </span>
          <h1 className="font-serif text-3xl md:text-4.5xl text-white font-light tracking-wide uppercase">
            Selected Works
          </h1>
        </div>

        {/* Sticky Filter Bar */}
        <div className="sticky top-16 bg-bg-midnight border-b border-accent/10 py-4 z-40 mb-10 select-none">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center overflow-x-auto scrollbar-hide">
            <div className="flex space-x-8 md:space-x-12 scroll-px-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative py-2 font-sans text-xs md:text-[13px] uppercase tracking-widest transition-colors duration-300 whitespace-nowrap focus:outline-none ${
                    activeCategory === cat ? "text-white font-medium" : "text-text-muted hover:text-white"
                  }`}
                >
                  <span>{cat}</span>
                  {activeCategory === cat && (
                    <motion.div
                      layoutId="filterUnderline"
                      className="absolute bottom-0 left-0 w-full h-[1px] bg-accent"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Architectural Masonry Pinterest Grid */}
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {filteredProjects.length > 0 ? (
            <div className="w-full">
              <motion.div 
                layout 
                className="columns-1 md:columns-2 lg:columns-4 gap-6 [column-fill:balance] w-full"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, idx) => {
                    // Stagger heights and offsets to build a beautiful asymmetric Pinterest alignment
                    const offsets = [
                      "lg:pt-0",
                      "lg:pt-16",
                      "lg:pt-8",
                      "lg:pt-24",
                    ];
                    const offsetClass = offsets[idx % offsets.length];
                    const aspects = [
                      "aspect-[3/4]",
                      "aspect-[1/1]",
                      "aspect-[4/5]",
                      "aspect-[2/3]",
                    ];
                    const aspectClass = aspects[idx % aspects.length];
                    
                    return (
                      <motion.div
                        key={project.slug}
                        layout
                        initial={{ opacity: 0, scale: 0.98, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98, y: -15 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className={`break-inside-avoid mb-6 block ${offsetClass}`}
                      >
                        <ProjectCard project={project} aspectClass={aspectClass} />
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>
          ) : (
            <div className="py-20 text-center border border-dashed border-accent/10">
              <p className="font-serif text-lg italic text-[#D4AF37]">
                Tidak ada proyek yang sesuai dengan filter ini.
              </p>
              <button
                onClick={() => handleCategoryChange("Semua")}
                className="mt-4 text-xs uppercase tracking-widest text-[#D4AF37] hover:text-white font-sans"
              >
                Kembali ke Semua Proyek
              </button>
            </div>
          )}
        </div>

      </div>
    </PageTransition>
  );
}
