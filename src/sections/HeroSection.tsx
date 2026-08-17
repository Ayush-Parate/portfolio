/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import FadeIn from "../components/FadeIn";
import ContactButton from "../components/ContactButton";
import Magnet from "../components/Magnet";
import TypingRoles from "../components/TypingRoles";
import MobileNavbar from "../components/MobileNavbar";
import ayushIcon from "../assets/Ayush Icon.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-x-clip bg-[#0C0C0C]">
      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center items-center relative px-6 md:px-10 pt-24 sm:pt-32 pb-10 sm:pb-0">
        {/* Layered Text and Portrait Container */}
        <div className="relative w-full flex justify-center items-center h-full sm:h-auto">
          
          {/* Background Name (Behind Image) */}
          <div className="w-full overflow-hidden relative z-0 flex justify-center">
            <FadeIn delay={0.15} y={40} className="w-full">
              <div className="flex flex-row items-center justify-center gap-2 sm:gap-4 md:gap-6 w-full px-2">
                <h2 className="hero-heading font-black uppercase tracking-tighter text-[clamp(1.4rem,8.3vw,210px)] leading-none whitespace-nowrap">HI, I'M</h2>
                <h1 className="hero-heading font-black uppercase tracking-tighter leading-none whitespace-nowrap text-[clamp(1.4rem,8.3vw,210px)] text-center">
                  AYUSH PARATE
                </h1>
              </div>
            </FadeIn>
          </div>

          {/* Hero Portrait */}
          <div className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none mt-6 sm:mt-0">
            <FadeIn delay={0.6} y={30}>
              <Magnet padding={150} strength={3}>
                <img
                  src={ayushIcon}
                  alt="Ayush Parate"
                  style={{
                    WebkitMaskImage: "radial-gradient(ellipse 95% 85% at 50% 30%, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 98%)",
                    maskImage: "radial-gradient(ellipse 95% 85% at 50% 30%, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 98%)"
                  }}
                  className="w-[210px] xs:w-[250px] sm:w-[360px] md:w-[440px] lg:w-[520px] object-contain select-none filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
                />
              </Magnet>
            </FadeIn>
          </div>

          {/* Foreground Name (In front of Image - Outline Only) */}
          <div className="absolute w-full overflow-hidden z-20 pointer-events-none select-none flex justify-center">
            <FadeIn delay={0.15} y={40} className="w-full">
              <div className="flex flex-row items-center justify-center gap-2 sm:gap-4 md:gap-6 w-full px-2">
                <h2 className="hero-heading-outline font-black uppercase tracking-tighter text-[clamp(1.4rem,8.3vw,210px)] leading-none whitespace-nowrap">HI, I'M</h2>
                <h1 className="hero-heading-outline font-black uppercase tracking-tighter leading-none whitespace-nowrap text-[clamp(1.4rem,8.3vw,210px)] text-center">
                  AYUSH PARATE
                </h1>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end px-6 md:px-10 pb-8 sm:pb-8 md:pb-10 gap-8 sm:gap-4 relative z-[70]">
        <FadeIn delay={0.35} y={20} className="flex flex-col items-center sm:items-start gap-6 md:gap-10 text-center sm:text-left">
          <TypingRoles align="left" size="large" />
          <div className="flex flex-col items-center sm:items-start gap-4">
            <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[240px] sm:max-w-[260px] md:max-w-[320px] text-[clamp(0.75rem,1.2vw,1.4rem)]">
              A computer engineer specializing in TypeScript, backend development, cybersecurity, and networking
            </p>
            <a 
              href="https://www.youtube.com/channel/UCCzYEzXDGkFZ-dm5yvlbO6w" 
              target="_blank" 
              rel="noreferrer"
              className="group flex items-center gap-3 bg-red-600/10 hover:bg-red-600/20 border border-red-600/20 hover:border-red-600/40 px-4 py-2 rounded-full transition-all duration-300 w-fit"
            >
              <div className="relative">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse block" />
                <span className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-red-500 animate-ping opacity-75" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-red-500 font-black uppercase tracking-[0.2em] leading-none mb-1">Youtuber</span>
                <span className="text-white text-xs font-bold uppercase tracking-widest leading-none">Bug Bounty Base</span>
              </div>
            </a>
          </div>
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="flex flex-col items-center sm:items-end gap-2 w-full sm:w-auto">
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
