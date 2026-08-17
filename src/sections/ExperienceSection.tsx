import React from "react";
import FadeIn from "../components/FadeIn";

const EXPERIENCE_DATA = [
  {
    number: "01",
    role: "Website Developer Intern",
    company: "V2v edtech",
    duration: "06/2024 - 07/2024",
    location: "Mumbai, Maharashtra",
    responsibilities: [
      "Developed and maintained responsive websites, ensuring seamless user experience",
      "Implemented front-end and back-end functionalities using HTML, JavaScript, React.js, and Node.js",
      "Optimized website performance and ensured compatibility across multiple browsers",
      "Collaborated with designers and backend developers to create interactive web applications"
    ]
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative px-4 sm:px-8 md:px-10 py-16 sm:py-24 md:py-32">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-[#0C0C0C] font-black uppercase text-center text-[clamp(2.5rem,12vw,160px)] leading-none mb-12 sm:mb-20 md:mb-28">
          Experience
        </h2>

        <div className="flex flex-col">
          {EXPERIENCE_DATA.map((exp, i) => (
            <FadeIn key={exp.number} delay={i * 0.1} y={30}>
              <div className="flex flex-col md:flex-row items-start py-8 sm:py-10 md:py-12 border-t border-[#0C0C0C]/15 last:border-b last:border-[#0C0C0C]/15 gap-4 sm:gap-6 md:gap-12">
                <span className="text-[#0C0C0C] font-black text-[clamp(2.5rem,10vw,140px)] leading-none shrink-0 min-w-[80px] sm:min-w-[120px]">
                  {exp.number}
                </span>
                <div className="flex flex-col gap-4 w-full">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 sm:gap-2">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[#0C0C0C] font-medium uppercase text-[clamp(1.1rem,2.5vw,2.2rem)] leading-tight">
                        {exp.role}
                      </h3>
                      <span className="text-[#0C0C0C]/40 uppercase text-[10px] sm:text-xs md:text-base tracking-widest font-bold">
                        {exp.company} • {exp.location}
                      </span>
                    </div>
                    <span className="text-[#0C0C0C]/60 font-medium text-[10px] sm:text-sm md:text-base uppercase tracking-tighter shrink-0 border border-[#0C0C0C]/10 px-2 py-1 rounded-md sm:border-none sm:p-0">
                      {exp.duration}
                    </span>
                  </div>
                  
                  <ul className="flex flex-col gap-3 mt-2">
                    {exp.responsibilities.map((item, idx) => (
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
