import React from "react";
import { motion } from "motion/react";
import FadeIn from "../components/FadeIn";

const LANGUAGES = [
  { name: "English", level: 4, label: "Advanced" },
  { name: "Hindi", level: 5, label: "Advanced / Native" },
  { name: "Marathi", level: 5, label: "Advanced / Native" },
];

function LanguageItem({ name, level, label, index }: { name: string; level: number; label: string; index: number; key?: string | number }) {
  return (
    <FadeIn delay={0.1 + index * 0.1} y={20}>
      <div className="flex flex-col gap-3 group">
        <div className="flex justify-between items-end">
          <span className="text-[#D7E2EA] font-medium uppercase tracking-[0.2em] text-xs sm:text-sm">
            {name}
          </span>
          <span className="text-[#D7E2EA]/40 text-[10px] sm:text-xs uppercase font-bold tracking-widest">
            {label}
          </span>
        </div>
        
        <div className="flex gap-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="relative w-full h-1 bg-[#D7E2EA]/10 rounded-full overflow-hidden">
              {i < level && (
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 0.3 + (index * 0.1) + (i * 0.05), ease: "circOut" }}
                  viewport={{ once: true }}
                  className="absolute inset-0 bg-[#D7E2EA]"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}

export default function LanguagesSection() {
  return (
    <section id="skills" className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-20 relative pt-20 sm:pt-32 px-6 md:px-10">
      <div className="max-w-4xl mx-auto pb-10 sm:pb-20">
        <FadeIn y={30}>
          <h2 className="text-[#D7E2EA]/20 font-black uppercase text-[clamp(2.5rem,8vw,100px)] leading-none mb-12 sm:mb-20 text-center sm:text-left">
            Languages
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-16">
          {LANGUAGES.map((lang, i) => (
            <LanguageItem 
              key={lang.name} 
              name={lang.name}
              level={lang.level}
              label={lang.label}
              index={i} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
