import React from "react";
import FadeIn from "../components/FadeIn";

const EDUCATION_DATA = [
  {
    number: "01",
    degree: "B.Tech in Computer Engineering",
    institution: "ITM Skills University",
    duration: "2026 - Present",
    location: "Mumbai, Maharashtra",
    details: [
      "Currently in 2nd year of B.Tech in Computer Engineering",
      "Deepening expertise in core computing principles and advanced software architectures",
      "Engaged in university-led technical projects and innovation labs"
    ]
  },
  {
    number: "02",
    degree: "Diploma in Computer Engineering",
    institution: "Vidyalankar Polytechnic",
    duration: "2022 - 2025",
    location: "Mumbai, Maharashtra",
    details: [
      "Aggregate Percentage: 79.66%",
      "Focused on programming, networking, and system management",
      "Gained hands-on experience in software development and technical problem-solving"
    ]
  },
  {
    number: "03",
    degree: "SSC (Secondary School Certificate)",
    institution: "Saibaba Path MPS",
    duration: "2010 - 2022",
    location: "Mumbai, India",
    details: [
      "Completed primary and secondary education with a strong foundation in core subjects",
      "Active participation in school technical and cultural events"
    ]
  }
];

export default function EducationSection() {
  return (
    <section id="education" className="bg-[#FFFFFF] px-4 sm:px-8 md:px-10 py-16 sm:py-24 md:py-32 z-10 relative border-t border-[#0C0C0C]/5">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-[#0C0C0C] font-black uppercase text-center text-[clamp(2.5rem,12vw,160px)] leading-none mb-12 sm:mb-20 md:mb-28">
          Education
        </h2>

        <div className="flex flex-col">
          {EDUCATION_DATA.map((edu, i) => (
            <FadeIn key={edu.number} delay={i * 0.1} y={30}>
              <div className="flex flex-col md:flex-row items-start py-8 sm:py-10 md:py-12 border-t border-[#0C0C0C]/15 last:border-b last:border-[#0C0C0C]/15 gap-4 sm:gap-6 md:gap-12">
                <span className="text-[#0C0C0C] font-black text-[clamp(2.5rem,10vw,140px)] leading-none shrink-0 min-w-[80px] sm:min-w-[120px]">
                  {edu.number}
                </span>
                <div className="flex flex-col gap-4 w-full">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 sm:gap-2">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[#0C0C0C] font-medium uppercase text-[clamp(1.1rem,2.5vw,2.2rem)] leading-tight">
                        {edu.degree}
                      </h3>
                      <span className="text-[#0C0C0C]/40 uppercase text-[10px] sm:text-xs md:text-base tracking-widest font-bold">
                        {edu.institution} • {edu.location}
                      </span>
                    </div>
                    <span className="text-[#0C0C0C]/60 font-medium text-[10px] sm:text-sm md:text-base uppercase tracking-tighter shrink-0 border border-[#0C0C0C]/10 px-2 py-1 rounded-md sm:border-none sm:p-0">
                      {edu.duration}
                    </span>
                  </div>
                  
                  <ul className="flex flex-col gap-3 mt-2">
                    {edu.details.map((item, idx) => (
                      <li key={idx} className="flex gap-3 sm:gap-4 text-[#0C0C0C] font-light leading-relaxed opacity-70 text-[clamp(0.85rem,1.7vw,1.2rem)]">
                        <span className="shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-[#0C0C0C]/30" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
