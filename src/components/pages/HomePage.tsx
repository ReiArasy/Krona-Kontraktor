/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import PageTransition from "../ui/PageTransition";
import HeroSection from "../sections/HeroSection";
import AboutSnippet from "../sections/AboutSnippet";
import BrandSplitServices from "../sections/BrandSplitServices";
import FeaturedProjects from "../sections/FeaturedProjects";
import StatsCounter from "../sections/StatsCounter";
import CTAStrip from "../sections/CTAStrip";

export default function HomePage() {
  return (
    <PageTransition>
      <div className="w-full bg-bg-midnight">
        <HeroSection />
        <AboutSnippet />
        <BrandSplitServices />
        <FeaturedProjects />
        <StatsCounter />
        <CTAStrip />
      </div>
    </PageTransition>
  );
}
