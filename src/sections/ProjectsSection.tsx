/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";
import LiveProjectButton from "../components/LiveProjectButton";

interface Project {
  number: string;
  name: string;
  category: string;
  description: string;
  images: {
    col1_1: string;
    col1_2: string;
    col2: string;
  };
}

const PROJECTS: Project[] = [
  {
    number: "01",
    name: "HealthSecure",
    category: "Full-Stack • AI • Cybersecurity",
    description: "A multi-role healthcare platform using React, Node.js, and MongoDB. Implemented Zero-Knowledge Proofs (ZKP) for private record sharing and an AI-powered disease prediction engine using Python and Machine Learning.",
    images: {
      col1_1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      col1_2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    },
  },
  {
    number: "02",
    name: "NexusMail",
    category: "Communications • Security",
    description: "A secure, encrypted email client focused on privacy and seamless user experience. Developed with high-performance backend protocols and a modern React interface.",
    images: {
      col1_1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      col1_2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    },
  },
  {
    number: "03",
    name: "SevaSetu",
    category: "Community • Social Impact",
    description: "An interactive platform bridging the gap between volunteers and community service organizations. Features real-time coordination and resource management tools.",
    images: {
      col1_1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      col1_2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    },
  },
  {
    number: "04",
    name: "Network Manager",
    category: "System Management",
    description: "Leveraging a solid base in programming and networking to build tools for secure system management and infrastructure monitoring.",
    images: {
      col1_1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      col1_2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    },
  },
];

export default function ProjectsSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      ref={container}
      className="bg-[#0C0C0C] z-20 relative pt-20 px-5 sm:px-8 md:px-10 pb-20"
    >
      <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] leading-none mb-16 sm:mb-20 md:mb-28">
        Project
      </h2>

      <div className="flex flex-col gap-20">
        {PROJECTS.map((project, i) => {
          const targetScale = 1 - (PROJECTS.length - 1 - i) * 0.03;
          return (
            <Card
              key={i}
              i={i}
              {...project}
              progress={scrollYProgress}
              range={[i * (1 / PROJECTS.length), 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}

interface CardProps extends Project {
  i: number;
  progress: any;
  range: [number, number];
  targetScale: number;
  description: string;
  key?: React.Key;
}

function Card({ i, number, name, category, images, progress, range, targetScale, description }: CardProps) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={container} className="min-h-[60vh] sm:h-[85vh] flex items-center justify-center sticky top-20 sm:top-24 md:top-32 py-10 sm:py-0">
      <motion.div
        style={{
          scale,
          top: `calc(5vh + ${i * 20}px)`,
        }}
        className="relative w-full max-w-6xl h-full sm:h-auto min-h-[500px] bg-[#0C0C0C] border-2 border-[#D7E2EA] rounded-[30px] sm:rounded-[50px] md:rounded-[60px] p-5 sm:p-6 md:p-8 flex flex-col gap-5 sm:gap-6 overflow-hidden"
      >
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="text-[#D7E2EA] font-black text-[clamp(2rem,6vw,80px)] leading-none">
              {number}
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="text-[#D7E2EA]/60 uppercase text-[10px] sm:text-sm tracking-widest font-medium">
                {category}
              </span>
              <h3 className="text-[#D7E2EA] font-bold uppercase text-base sm:text-xl md:text-2xl leading-tight">
                {name}
              </h3>
            </div>
          </div>
          <div className="w-full sm:w-auto">
            <LiveProjectButton />
          </div>
        </div>

        <p className="text-[#D7E2EA]/70 text-xs sm:text-base max-w-4xl leading-relaxed">
          {description}
        </p>

        {/* Bottom Row - Image Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-10 gap-4 sm:gap-6 min-h-0 overflow-hidden">
          <div className="md:col-span-4 flex flex-row md:flex-col gap-4 sm:gap-6 h-[120px] sm:h-[200px] md:h-full">
            <img
              src={images.col1_1}
              alt=""
              className="w-1/2 md:w-full h-full md:h-[clamp(130px,16vw,230px)] object-cover rounded-[20px] sm:rounded-[50px] md:rounded-[60px]"
            />
            <img
              src={images.col1_2}
              alt=""
              className="w-1/2 md:w-full h-full md:flex-1 md:h-[clamp(160px,22vw,340px)] object-cover rounded-[20px] sm:rounded-[50px] md:rounded-[60px]"
            />
          </div>
          <div className="md:col-span-6 h-[200px] sm:h-[300px] md:h-full">
            <img
              src={images.col2}
              alt=""
              className="w-full h-full object-cover rounded-[20px] sm:rounded-[50px] md:rounded-[60px]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
