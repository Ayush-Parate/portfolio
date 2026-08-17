/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import HeroSection from "./sections/HeroSection";
import MarqueeSection from "./sections/MarqueeSection";
import AboutSection from "./sections/AboutSection";
import BugBountyBaseSection from "./sections/BugBountyBaseSection";
import CertificationsSection from "./sections/CertificationsSection";
import ExperienceSection from "./sections/ExperienceSection";
import EducationSection from "./sections/EducationSection";
import LanguagesSection from "./sections/LanguagesSection";
import ProjectsSection from "./sections/ProjectsSection";
import ContactSection from "./sections/ContactSection";
import SocialFloatingBar from "./components/SocialFloatingBar";

export default function App() {
  return (
    <main className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-kanit overflow-x-clip">
      <Navbar />
      <SocialFloatingBar />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <BugBountyBaseSection />
      <CertificationsSection />
      <ExperienceSection />
      <EducationSection />
      <LanguagesSection />
      <ProjectsSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-[#0C0C0C] py-20 text-center px-10 border-t border-[#D7E2EA]/10">
        <div className="flex flex-col items-center gap-4">
          <a 
            href="https://www.youtube.com/channel/UCCzYEzXDGkFZ-dm5yvlbO6w" 
            target="_blank" 
            rel="noreferrer"
            className="text-red-500 hover:text-red-400 transition-colors uppercase tracking-[0.3em] font-black text-sm mb-2"
          >
            Bug Bounty Base
          </a>
          <p className="opacity-40 uppercase tracking-widest text-xs">
            © {new Date().getFullYear()} Ayush Parate. All Rights Reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
