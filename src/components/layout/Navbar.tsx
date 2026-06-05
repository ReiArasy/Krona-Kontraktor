/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  currentPath: string; // e.g. "/", "/projects", "/about", "/contact", "/blog"
}

export default function Navbar({ currentPath }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor scroll height to transition from transparent to rich solid midnight blue
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentPath]);

  const navLinks = [
    { label: "Home", href: "#/" },
    { label: "Projects", href: "#/projects" },
    { label: "About", href: "#/about" },
    { label: "Blog", href: "#/blog" },
    { label: "Contact", href: "#/contact" },
  ];

  // Logic to determine active state
  const isActive = (href: string) => {
    const cleanPath = currentPath === "" ? "/" : currentPath;
    const cleanHref = href.replace("#", "");
    if (cleanHref === "/") {
      return cleanPath === "/";
    }
    return cleanPath.startsWith(cleanHref);
  };

  const menuContainerVariants = {
    closed: {
      opacity: 0,
      y: "-100%",
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  const menuItemVariants = {
    closed: { opacity: 0, y: 30 },
    open: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${
          isScrolled
            ? "bg-bg-midnight/90 backdrop-blur-md border-b border-white/5 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Wordmark Left */}
          <a
            href="#/"
            className="font-sans font-bold text-white uppercase tracking-[0.2em] text-xs hover:text-accent transition-colors duration-300"
            style={{ fontSize: "14px", letterSpacing: "0.15em" }}
          >
            KRONA
          </a>

          {/* Navigation Links Center */}
          <nav className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative font-sans text-[13px] uppercase tracking-wider text-text-white/80 hover:text-white transition-colors duration-300 py-1"
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="navbarUnderline"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-accent"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Styled text link, no button style (Right) */}
          <div className="hidden md:block">
            <a
              href="#/contact"
              className="text-xs uppercase font-sans tracking-[0.28em] text-accent hover:text-accent-hover transition-colors duration-300"
            >
              MEMULAI PROYEK →
            </a>
          </div>

          {/* Mobile hamburger menu (Right) */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-accent transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.5]" />
              ) : (
                <div className="flex flex-col space-y-1.5 justify-center items-end w-6 h-6">
                  <span className="w-6 h-[2px] bg-white transition-all"></span>
                  <span className="w-4 h-[2px] bg-white transition-all"></span>
                </div>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Overlay Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={menuContainerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 w-full h-screen bg-[#02060F] z-45 flex flex-col justify-center px-8"
          >
            <div className="flex flex-col space-y-8 max-w-lg mx-auto w-full">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37]">
                PT. KRONA ARSITEKTUR NUSANTARA
              </span>
              <div className="h-[1px] bg-white/10 w-full" />
              <nav className="flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <motion.div key={link.label} variants={menuItemVariants}>
                    <a
                      href={link.href}
                      className="text-3xl font-serif text-white hover:text-[#D4AF37] transition-all flex items-center justify-between"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span>{link.label}</span>
                      {isActive(link.href) && (
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      )}
                    </a>
                  </motion.div>
                ))}
              </nav>
              <div className="h-[1px] bg-white/10 w-full" />
              <motion.div variants={menuItemVariants} className="pt-4 flex flex-col space-y-2">
                <span className="text-xs text-text-muted">Proyek Eksklusif & Manifesto Visual</span>
                <a
                  href="#/contact"
                  className="text-xs uppercase font-sans tracking-[0.2em] text-[#D4AF37]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  MEMULAI PROYEK →
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
