/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SmoothScrollProvider from "./components/layout/SmoothScrollProvider";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import CustomCursor from "./components/ui/CustomCursor";

// Page Views
import HomePage from "./components/pages/HomePage";
import ProjectsPage from "./components/pages/ProjectsPage";
import ProjectDetailPage from "./components/pages/ProjectDetailPage";
import BlogPage from "./components/pages/BlogPage";
import BlogDetailPage from "./components/pages/BlogDetailPage";
import AboutPage from "./components/pages/AboutPage";
import ContactPage from "./components/pages/ContactPage";

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || "#/");

  useEffect(() => {
    const handleHashChange = () => {
      const newHash = window.location.hash || "#/";
      setCurrentHash(newHash);

      // Reset scroll position instantly to prevent page transition coordinate overlaps
      window.scrollTo(0, 0);
      if ((window as any).lenis) {
        (window as any).lenis.scrollTo(0, { immediate: true });
      }

      // Notify ScrollTrigger to refresh calculation matrices
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Parse Hash Path
  const parseRoute = () => {
    const path = currentHash.replace("#", "") || "/";

    if (path === "/") {
      return { view: "home", param: "" };
    }
    if (path === "/projects") {
      return { view: "projects", param: "" };
    }
    if (path.startsWith("/projects/")) {
      const slug = path.split("/projects/")[1];
      return { view: "project-detail", param: slug };
    }
    if (path === "/blog") {
      return { view: "blog", param: "" };
    }
    if (path.startsWith("/blog/")) {
      const slug = path.split("/blog/")[1];
      return { view: "blog-detail", param: slug };
    }
    if (path === "/about") {
      return { view: "about", param: "" };
    }
    if (path === "/contact") {
      return { view: "contact", param: "" };
    }

    return { view: "home", param: "" }; // Fallback to Home view
  };

  const { view, param } = parseRoute();

  // Render active core View
  const renderActiveView = () => {
    switch (view) {
      case "home":
        return <HomePage />;
      case "projects":
        return <ProjectsPage />;
      case "project-detail":
        return <ProjectDetailPage slug={param} />;
      case "blog":
        return <BlogPage />;
      case "blog-detail":
        return <BlogDetailPage slug={param} />;
      case "about":
        return <AboutPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  // Keep track of navigation path string for menu items
  const currentPathStr = currentHash.replace("#", "") || "/";

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-bg-midnight flex flex-col justify-between selection:bg-accent selection:text-bg-midnight overflow-x-hidden">
        {/* Custom Interactive cursor - Desktop / Pointer devices only */}
        <CustomCursor />

        {/* Global Navigation Header (translates transparent -> solid on scroll) */}
        <Navbar currentPath={currentPathStr} />

        {/* Main Immersive content portal */}
        <main className="flex-grow w-full">
          {renderActiveView()}
        </main>

        {/* Dynamic Global Footer */}
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
