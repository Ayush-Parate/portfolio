import React from "react";
import { motion } from "motion/react";
import { Github, Instagram, Linkedin, Youtube } from "lucide-react";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/ayush-parate-04302426a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    color: "hover:text-[#0077B5]",
  },
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/Ayush-Parate",
    color: "hover:text-white",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/a_y_u_s_h_1712?igsh=MWpsZzBqaGo3enN6aw==",
    color: "hover:text-[#E4405F]",
  },
];

export default function SocialFloatingBar() {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] flex flex-col items-end gap-4 px-4 md:px-6 pointer-events-none hidden md:flex">
      {/* Social Icons */}
      <div className="flex flex-col gap-6 pointer-events-auto">
        {SOCIAL_LINKS.map((link, i) => (
          <motion.a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
            className={`group relative flex items-center gap-4 text-[#D7E2EA]/40 transition-colors duration-300 ${link.color}`}
            whileHover={{ x: -5 }}
          >
            <span className="absolute right-full mr-4 text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              {link.name}
            </span>
            <link.icon size={22} className="transition-transform duration-300 group-hover:scale-110" />
          </motion.a>
        ))}
      </div>

      {/* YouTube Vertical Label */}
      <motion.a
        href="https://www.youtube.com/channel/UCCzYEzXDGkFZ-dm5yvlbO6w"
        target="_blank"
        rel="noreferrer"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        className="group flex items-center gap-4 pointer-events-auto pt-10"
      >
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-red-500 font-black uppercase tracking-[0.2em] leading-none mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Subscribe
          </span>
          <span className="text-[#D7E2EA]/40 group-hover:text-red-500 transition-colors duration-300 text-xs font-bold uppercase tracking-[0.3em] vertical-text">
            Bug Bounty Base
          </span>
        </div>
        <div className="relative">
          <Youtube className="text-red-600 group-hover:scale-110 transition-transform duration-300" size={24} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        </div>
      </motion.a>

      <style dangerouslySetInnerHTML={{ __html: `
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}} />
    </div>
  );
}
