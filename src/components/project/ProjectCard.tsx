/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Project } from "../../data";

interface ProjectCardProps {
  project: Project;
  aspectClass?: string; // e.g. "aspect-[3/4]" or "aspect-[4/3]"
}

export default function ProjectCard({ project, aspectClass = "aspect-[4/3]" }: ProjectCardProps) {
  return (
    <a
      href={`#/projects/${project.slug}`}
      data-cursor="project"
      className="relative block w-full overflow-hidden sharp-card group bg-bg-midnight/20"
    >
      <div className={`w-full relative ${aspectClass} overflow-hidden`}>
        <img
          src={project.cover}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-104"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Cinematic dark overlay appearing on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/70 transition-all duration-500 ease-out flex flex-col justify-end p-8" />

        {/* Text information fading and sliding up on hover */}
        <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col space-y-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[400ms] cubic-bezier(0.22, 1, 0.36, 1) z-10 select-none">
          <span className="text-xs uppercase tracking-[0.18em] text-accent font-mono font-medium">
            {project.category}
          </span>
          <h3 className="font-serif text-2xl text-white font-light tracking-wide">
            {project.title}
          </h3>
          <div className="pt-2 flex items-center justify-between pointer-events-none">
            <span className="text-[13px] text-white/90 uppercase tracking-widest font-sans font-light flex items-center gap-1.5">
              Lihat Proyek <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
            <span className="text-[11px] text-text-muted font-mono">
              {project.location} / {project.year}
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}
