import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = ["About", "Experience", "Education", "Certifications", "Skills", "Projects", "Contact"];

export default function MobileNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {/* Menu Trigger */}
      <motion.button
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => setIsOpen(true)}
        className="md:hidden flex items-center gap-2 bg-[#D7E2EA]/5 backdrop-blur-md border border-[#D7E2EA]/10 px-4 py-2 rounded-full text-[#D7E2EA] font-bold uppercase tracking-widest text-xs z-[100]"
      >
        <Menu size={16} />
        Menu
      </motion.button>

      {/* Full Screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0C0C0C]/95 backdrop-blur-xl z-[200] flex flex-col justify-center items-center p-8"
          >
            {/* Close Button */}
            <motion.button
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 text-[#D7E2EA] bg-white/5 p-4 rounded-full border border-white/10"
            >
              <X size={24} />
            </motion.button>

            {/* Menu Items */}
            <nav className="flex flex-col items-center gap-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsOpen(false)}
                  className="text-[#D7E2EA] text-4xl sm:text-5xl font-black uppercase tracking-tighter hover:text-white transition-colors duration-300"
                >
                  {item}
                </motion.a>
              ))}
            </nav>

            {/* Bottom Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-12 flex flex-col items-center gap-2 text-center"
            >
              <span className="text-[#D7E2EA]/30 text-[10px] uppercase tracking-[0.3em] font-bold">
                Get in touch
              </span>
              <a href="mailto:ayush@example.com" className="text-[#D7E2EA]/60 text-sm font-medium">
                ayushparate@contact.me
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
