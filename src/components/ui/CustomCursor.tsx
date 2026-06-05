/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hoveredState, setHoveredState] = useState<"default" | "link" | "project">("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const cursorRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check if touch device
    const checkTouch = () => {
      const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
      setIsTouchDevice(isTouch);
      if (!isTouch) {
        document.documentElement.classList.add("custom-cursor-active");
      } else {
        document.documentElement.classList.remove("custom-cursor-active");
      }
    };

    checkTouch();
    window.addEventListener("resize", checkTouch);

    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Global event listeners to trace hover states seamlessly
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const closestProject = target.closest("[data-cursor='project']");
      if (closestProject) {
        setHoveredState("project");
        return;
      }

      const closestLink = target.closest("a, button, input[type='submit'], [role='button'], [data-cursor='link']");
      if (closestLink) {
        setHoveredState("link");
        return;
      }

      setHoveredState("default");
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver);

    // Animation loop for 0.1s lerped movement
    let currentX = 0;
    let currentY = 0;
    const lerpSpeed = 0.15; // smooth delay match

    const updateCursor = () => {
      currentX += (targetPos.current.x - currentX) * lerpSpeed;
      currentY += (targetPos.current.y - currentY) * lerpSpeed;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      requestRef.current = requestAnimationFrame(updateCursor);
    };

    requestRef.current = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener("resize", checkTouch);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [isTouchDevice, isVisible]);

  if (isTouchDevice || !isVisible) return null;

  // Render cursor with responsive styling based on hover states
  let sizeClass = "w-2.5 h-2.5";
  let content = null;

  if (hoveredState === "link") {
    sizeClass = "w-10 h-10 bg-white/20 border border-white/40 scale-110";
  } else if (hoveredState === "project") {
    sizeClass = "w-16 h-16 bg-white border border-accent scale-100 flex items-center justify-center";
    content = (
      <span className="text-[10px] tracking-widest text-[#02060F] font-mono leading-none font-bold">
        VIEW
      </span>
    );
  }

  return (
    <div
      ref={cursorRef}
      id="custom-cursor"
      className={`fixed top-0 left-0 pointer-events-none z-9999 rounded-full transition-all duration-300 ease-out will-change-transform mix-blend-difference flex items-center justify-center ${sizeClass} ${
        hoveredState !== "project" ? "bg-white" : ""
      }`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
      }}
    >
      {content}
    </div>
  );
}
