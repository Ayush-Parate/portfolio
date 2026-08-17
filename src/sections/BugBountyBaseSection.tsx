import React from "react";
import { motion } from "motion/react";
import { 
  Bug, 
  Terminal, 
  ShieldAlert, 
  Target, 
  Search, 
  Globe, 
  Wrench, 
  Flag,
  Youtube,
  ExternalLink
} from "lucide-react";
import FadeIn from "../components/FadeIn";

const CHANNEL_TOPICS = [
  { icon: <Bug size={24} />, title: "Bug Hunting Tutorials", desc: "Beginner to Advanced paths" },
  { icon: <Globe size={24} />, title: "Web Security", desc: "Deep dives into application safety" },
  { icon: <ShieldAlert size={24} />, title: "Vulnerability Demos", desc: "Real-world security analysis" },
  { icon: <Target size={24} />, title: "Methodologies", desc: "Proven tips and hunting strategies" },
  { icon: <Search size={24} />, title: "Recon Techniques", desc: "The art of information gathering" },
  { icon: <Terminal size={24} />, title: "Networking & HTTP", desc: "Mastering the basics of the web" },
  { icon: <Wrench size={24} />, title: "Hacking Tools", desc: "Expert guides on essential software" },
  { icon: <Flag size={24} />, title: "CTF Walkthroughs", desc: "Solving capture-the-flag challenges" },
];

export default function BugBountyBaseSection() {
  return (
    <section id="bug-bounty-base" className="relative bg-[#0C0C0C] py-24 sm:py-32 px-5 sm:px-8 md:px-10 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left Side - Info */}
          <div className="lg:w-1/2 flex flex-col gap-8">
            <FadeIn delay={0} y={30}>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-red-600 rounded-2xl text-white">
                  <Youtube size={32} />
                </div>
                <h2 className="text-[#D7E2EA] font-black uppercase text-[clamp(2rem,5vw,3.5rem)] leading-none tracking-tight">
                  Bug Bounty Base
                </h2>
              </div>
              <p className="text-[#D7E2EA] font-medium text-xl leading-relaxed mb-4">
                Welcome to your ultimate hub for Bug Hunting, Cybersecurity, and Ethical Hacking.
              </p>
              <p className="text-[#D7E2EA]/60 font-light leading-relaxed text-lg">
                Whether you're a beginner starting your cybersecurity journey or an experienced hunter looking to sharpen your skills, 
                Bug Bounty Base helps you learn practical hacking techniques in an easy and structured way.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} y={30} className="p-8 bg-[#FFFFFF]/5 border border-red-600/20 rounded-[32px] backdrop-blur-sm">
              <h3 className="text-red-500 font-bold uppercase tracking-widest text-sm mb-4">🎯 Our Mission</h3>
              <p className="text-[#D7E2EA] font-medium text-lg leading-relaxed">
                To build a strong community of ethical hackers and help aspiring cybersecurity enthusiasts master bug bounty hunting.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} y={30} className="p-8 border border-[#FFFFFF]/10 rounded-[32px]">
              <h3 className="text-[#D7E2EA]/40 font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2">
                <ShieldAlert size={16} /> ⚠️ Disclaimer
              </h3>
              <p className="text-[#D7E2EA]/40 font-light text-sm italic leading-relaxed">
                All content on this channel is strictly for educational and ethical purposes only. Unauthorized activities are illegal.
              </p>
            </FadeIn>

            <FadeIn delay={0.4} y={30}>
              <a 
                href="https://www.youtube.com/channel/UCCzYEzXDGkFZ-dm5yvlbO6w"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-widest px-8 py-5 rounded-full transition-all duration-300"
              >
                Join the Community
                <ExternalLink size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </FadeIn>
          </div>

          {/* Right Side - Topics Grid */}
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CHANNEL_TOPICS.map((topic, i) => (
              <FadeIn key={topic.title} delay={0.1 * i} y={20} className="group bg-[#FFFFFF]/5 hover:bg-[#FFFFFF]/10 border border-[#FFFFFF]/10 p-6 rounded-[24px] transition-all duration-300">
                <div className="text-red-500 mb-4 group-hover:scale-110 transition-transform duration-300 origin-left">
                  {topic.icon}
                </div>
                <h4 className="text-[#D7E2EA] font-bold uppercase text-xs tracking-[0.2em] mb-2">{topic.title}</h4>
                <p className="text-[#D7E2EA]/40 text-sm font-light leading-snug">{topic.desc}</p>
              </FadeIn>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
