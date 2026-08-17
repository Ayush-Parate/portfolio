/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import FadeIn from "../components/FadeIn";
import AnimatedText from "../components/AnimatedText";
import ContactButton from "../components/ContactButton";

export default function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen flex flex-col justify-center items-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden">
      {/* Decorative Images - Hidden on Mobile */}
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 hidden sm:block">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt=""
          className="w-[120px] sm:w-[160px] md:w-[210px] object-contain opacity-50 sm:opacity-100"
        />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0 hidden sm:block">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt=""
          className="w-[100px] sm:w-[140px] md:w-[180px] object-contain opacity-50 sm:opacity-100"
        />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 hidden sm:block">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt=""
          className="w-[120px] sm:w-[160px] md:w-[210px] object-contain opacity-50 sm:opacity-100"
        />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0 hidden sm:block">
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt=""
          className="w-[130px] sm:w-[170px] md:w-[220px] object-contain opacity-50 sm:opacity-100"
        />
      </FadeIn>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center max-w-6xl mx-auto w-full">
        <FadeIn delay={0} y={40} className="mb-10 sm:mb-14 md:mb-16 text-center">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(2.5rem,12vw,160px)]">
            About me
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-20 md:mb-32">
          <div className="flex flex-col gap-6 text-left">
            <FadeIn delay={0.1} y={20}>
              <h3 className="text-[#D7E2EA] font-bold uppercase text-2xl sm:text-3xl tracking-tight">
                My Story & Mission
              </h3>
            </FadeIn>
            <AnimatedText
              text="I am a Computer Engineering student at ITM Skills University with a deep-seated passion for the intricate world of systems and security. My approach combines the precision of engineering with the creative problem-solving required in cybersecurity."
              className="text-[#D7E2EA]/80 font-medium leading-relaxed text-[clamp(1rem,2vw,1.25rem)]"
            />
            <AnimatedText
              text="Through my platform 'Bug Bounty Base', I don't just build; I analyze, secure, and share knowledge. I believe that the best developers are those who understand how to both build and break systems, ensuring that every line of code contributes to a more secure digital future."
              className="text-[#D7E2EA]/60 font-light leading-relaxed text-[clamp(0.9rem,1.8vw,1.1rem)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: "Backend Engineering",
                desc: "Specializing in TypeScript and Node.js to build scalable, high-performance server-side applications."
              },
              {
                title: "Cybersecurity",
                desc: "Active researcher in vulnerability assessment and secure coding practices through Bug Bounty Base."
              },
              {
                title: "Networking",
                desc: "Expertise in network protocols and system management, ensuring robust digital connectivity."
              },
              {
                title: "Content Creation",
                desc: "Educating and inspiring the next generation of developers and security researchers."
              }
            ].map((pillar, i) => (
              <FadeIn key={pillar.title} delay={0.2 + i * 0.1} y={20} className="bg-[#FFFFFF]/5 backdrop-blur-sm border border-[#FFFFFF]/10 p-6 rounded-2xl flex flex-col gap-3">
                <h4 className="text-[#D7E2EA] font-bold uppercase text-sm tracking-widest">{pillar.title}</h4>
                <p className="text-[#D7E2EA]/50 text-sm leading-relaxed">{pillar.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>

        <FadeIn delay={0.6} y={30} className="w-full sm:w-auto">
          <ContactButton className="w-full sm:w-auto" />
        </FadeIn>
      </div>
    </section>
  );
}
