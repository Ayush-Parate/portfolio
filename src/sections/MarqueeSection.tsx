/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";

import health1 from "../assets/Health1.png";
import health2 from "../assets/Health2.png";
import health3 from "../assets/Health3.png";
import health4 from "../assets/Health4.png";
import health5 from "../assets/Health5.png";

import nex1 from "../assets/Nex1.png";
import nex2 from "../assets/Nex2.png";
import nex3 from "../assets/Nex3.png";
import nex4 from "../assets/Nex4.png";
import nex5 from "../assets/Nex5.png";
import nex6 from "../assets/Nex6.png";

import seva1 from "../assets/Seva1.png";
import seva2 from "../assets/Seva2.png";
import seva3 from "../assets/Seva3.png";
import seva4 from "../assets/Seva4.png";
import seva5 from "../assets/Seva5.png";
import seva6 from "../assets/Seva6.png";
import seva7 from "../assets/Seva7.png";

const ROW1 = [
  seva1,
  nex4,
  health3,
  seva6,
  nex1,
  health5,
  seva3,
  nex5,
  health2,
];

const ROW2 = [
  health1,
  seva5,
  nex2,
  health4,
  seva2,
  nex6,
  seva7,
  nex3,
  seva4,
];

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const top = window.scrollY + rect.top;
      const currentOffset = (window.scrollY - top + window.innerHeight) * 0.3;
      setOffset(currentOffset);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      {/* Row 1 - Moves Right */}
      <div className="flex gap-3 mb-3" style={{ transform: `translateX(${offset - 200}px)`, willChange: "transform" }}>
        {[...ROW1, ...ROW1, ...ROW1].map((src, i) => (
          <div key={i} className="w-[420px] h-[270px] rounded-2xl overflow-hidden shrink-0 border border-white/10 bg-[#141414] p-2 flex items-center justify-center shadow-lg">
            <img
              src={src}
              alt="Project Preview"
              loading="lazy"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
        ))}
      </div>

      {/* Row 2 - Moves Left */}
      <div className="flex gap-3" style={{ transform: `translateX(${-(offset - 200)}px)`, willChange: "transform" }}>
        {[...ROW2, ...ROW2, ...ROW2].map((src, i) => (
          <div key={i} className="w-[420px] h-[270px] rounded-2xl overflow-hidden shrink-0 border border-white/10 bg-[#141414] p-2 flex items-center justify-center shadow-lg">
            <img
              src={src}
              alt="Project Preview"
              loading="lazy"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

