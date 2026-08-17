import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import FadeIn from "./FadeIn";
import MobileNavbar from "./MobileNavbar";

const NAV_ITEMS = ["About", "Experience", "Education", "Certifications", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        scrolled ? "py-4 bg-[#0C0C0C]/80 backdrop-blur-xl border-b border-white/5" : "py-8 bg-transparent"
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-10 flex justify-between items-center">
        {/* Logo/Name - Left Side */}
        <FadeIn delay={0} y={-20}>
          <a href="#" className="text-[#D7E2EA] font-black uppercase tracking-tighter text-xl">
            Ayush<span className="text-[#D7E2EA]/30">.Parate</span>
          </a>
        </FadeIn>

        {/* Desktop Navigation - Right Side */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          {NAV_ITEMS.map((item, i) => (
            <FadeIn key={item} delay={0.05 * i} y={-20}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-[#D7E2EA]/60 hover:text-[#D7E2EA] font-medium uppercase tracking-widest text-xs lg:text-sm transition-colors duration-300"
              >
                {item}
              </a>
            </FadeIn>
          ))}
        </nav>

        {/* Mobile Navigation Trigger */}
        <div className="md:hidden">
          <MobileNavbar />
        </div>
      </div>
    </header>
  );
}
