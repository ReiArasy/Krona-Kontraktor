/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import Hls from "hls.js";
import { gsap } from "gsap";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Initialize background video stream using Hls.js
    const video = videoRef.current;
    if (video) {
      const hlsSource = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"; // High-quality HLS test stream

      if (Hls.isSupported()) {
        const hls = new Hls({
          maxMaxBufferLength: 10,
          enableWorker: true,
        });
        hls.loadSource(hlsSource);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(() => {
            // Auto-play might be blocked by browsers, handled silently
          });
        });

        return () => {
          hls.destroy();
        };
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        // Native HLS for Safari
        video.src = hlsSource;
      }
    }
  }, []);

  useEffect(() => {
    // 2. GSAP load sequence setup
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Ensure elements are initially hidden/positioned to prevent flashing prior to animation
      gsap.set([titleLine1Ref.current, titleLine2Ref.current, scrollRef.current], {
        opacity: 0,
      });

      tl.to(
        titleLine1Ref.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        }
      )
        .to(
          titleLine2Ref.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5" // overlap beautifully
        )
        .to(
          scrollRef.current,
          {
            opacity: 1,
            duration: 0.4,
            ease: "power3.out",
          },
          "-=0.1" // continuous flow
        );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-bg-midnight flex flex-col justify-between"
    >
      {/* Background Media Container with slow Ken Burns scale zoom as continuous elegant motion */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none">
        <video
          ref={videoRef}
          className="w-full h-full object-cover scale-105"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=90"
        >
          {/* Fallback MP4 stream to make sure there's motion graphic in case HLS fails */}
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-minimalist-and-modern-building-interior-41584-large.mp4"
            type="video/mp4"
          />
        </video>
        {/* Ambient Dark Premium Overlay with deep midnight blue depth tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg-midnight/20 via-bg-midnight/40 to-bg-midnight/100" />
      </div>

      {/* Main Bottom Layout */}
      <div className="pb-16 px-6 md:px-12 z-10 flex flex-col md:flex-row justify-between items-baseline md:items-end w-full max-w-7xl mx-auto mt-auto gap-8">
        
        {/* Left Headline */}
        <div className="flex flex-col select-none">
          <p className="overflow-hidden mb-1">
            <span
              ref={titleLine1Ref}
              className="block font-serif text-4xl md:text-[80px] text-white font-light tracking-tight leading-[1.05]"
              style={{ transform: "translateY(50px)" }}
            >
              Membentuk Ruang.
            </span>
          </p>
          <p className="overflow-hidden">
            <span
              ref={titleLine2Ref}
              className="block font-serif text-4.5xl md:text-[80px] text-accent font-light italic leading-[1.05]"
              style={{ transform: "translateY(50px)" }}
            >
              Membangun Visi.
            </span>
          </p>
        </div>

        {/* Right Scroll Indicator */}
        <div
          ref={scrollRef}
          className="flex flex-col items-center justify-end self-end gap-3 select-none"
          style={{ transform: "translateY(0px)" }}
        >
          <span className="text-[11px] uppercase tracking-[0.22em] text-text-muted font-mono leading-none">
            scroll
          </span>
          <div className="w-[1px] h-12 bg-accent/20 overflow-hidden relative">
            {/* Animated pulsing vertical loop bar */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-accent animate-[bounce_2s_infinite_ease-in-out]" />
          </div>
        </div>

      </div>
    </section>
  );
}
