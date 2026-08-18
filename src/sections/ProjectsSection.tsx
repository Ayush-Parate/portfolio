/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X, Images } from "lucide-react";
import LiveProjectButton from "../components/LiveProjectButton";

import health1 from "../assets/Health1.png";
import health2 from "../assets/Health2.png";
import health3 from "../assets/Health3.png";
import health4 from "../assets/Health4.png";
import health5 from "../assets/Health5.png";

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
  gallery?: string[];
}

const PROJECTS: Project[] = [
  {
    number: "01",
    name: "HealthSecure",
    category: "Full-Stack • AI • Cybersecurity",
    description:
      "A multi-role healthcare platform using React, Node.js, and MongoDB. Implemented Zero-Knowledge Proofs (ZKP) for private record sharing and an AI-powered disease prediction engine using Python and Machine Learning.",
    images: {
      col1_1: health1,
      col1_2: health2,
      col2: health3,
    },
    gallery: [health1, health2, health3, health4, health5],
  },
  {
    number: "02",
    name: "NexusMail",
    category: "Communications • Security",
    description:
      "A secure, encrypted email client focused on privacy and seamless user experience. Developed with high-performance backend protocols and a modern React interface.",
    images: {
      col1_1:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      col1_2:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    },
  },
  {
    number: "03",
    name: "SevaSetu",
    category: "Community • Social Impact",
    description:
      "An interactive platform bridging the gap between volunteers and community service organizations. Features real-time coordination and resource management tools.",
    images: {
      col1_1:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      col1_2:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
      col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    },
  },
  {
    number: "04",
    name: "Network Manager",
    category: "System Management",
    description:
      "Leveraging a solid base in programming and networking to build tools for secure system management and infrastructure monitoring.",
    images: {
      col1_1:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      col1_2:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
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
        Projects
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

function Card({
  i,
  number,
  name,
  category,
  images,
  gallery,
  progress,
  range,
  targetScale,
  description,
}: CardProps) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(progress, range, [1, targetScale]);

  const allImages = gallery && gallery.length > 0 ? gallery : [images.col1_1, images.col1_2, images.col2];
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setModalIndex(index);
  };

  const closeLightbox = () => {
    setModalIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (modalIndex !== null) {
      setModalIndex((modalIndex - 1 + allImages.length) % allImages.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (modalIndex !== null) {
      setModalIndex((modalIndex + 1) % allImages.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft")
        setModalIndex((prev) => (prev !== null ? (prev - 1 + allImages.length) % allImages.length : null));
      if (e.key === "ArrowRight")
        setModalIndex((prev) => (prev !== null ? (prev + 1) % allImages.length : null));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalIndex, allImages.length]);

  return (
    <>
      <div
        ref={container}
        className="min-h-[60vh] sm:h-[85vh] flex items-center justify-center sticky top-20 sm:top-24 md:top-32 py-10 sm:py-0"
      >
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
                <h3 className="text-[#D7E2EA] font-bold uppercase text-base sm:text-xl md:text-2xl leading-tight flex items-center gap-3">
                  {name}
                  {gallery && gallery.length > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-xs font-medium tracking-normal normal-case flex items-center gap-1.5">
                      <Images size={13} /> {gallery.length} Screenshots
                    </span>
                  )}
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

          {/* Interactive Thumbnail Bar (if multi-image gallery exists) */}
          {gallery && gallery.length > 0 && (
            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1 scrollbar-none border-t border-[#D7E2EA]/10 pt-3">
              <div className="flex items-center gap-2">
                <span className="text-[11px] uppercase tracking-wider text-[#D7E2EA]/50 font-medium whitespace-nowrap">
                  Screenshots:
                </span>
                {gallery.map((img, gIdx) => (
                  <button
                    key={gIdx}
                    onClick={() => openLightbox(gIdx)}
                    className="relative group rounded-lg overflow-hidden border border-[#D7E2EA]/20 hover:border-red-500 opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105"
                  >
                    <img
                      src={img}
                      alt={`HealthSecure ${gIdx + 1}`}
                      className="w-12 h-8 sm:w-16 sm:h-10 object-cover rounded"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors flex items-center justify-center">
                      <span className="text-[10px] text-white font-bold drop-shadow">
                        #{gIdx + 1}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => openLightbox(0)}
                className="flex items-center gap-1.5 text-xs text-[#D7E2EA] hover:text-red-400 font-medium uppercase tracking-wider px-3 py-1.5 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 border border-[#D7E2EA]/15 rounded-full transition-all whitespace-nowrap"
              >
                <Maximize2 size={13} /> View Gallery ({gallery.length})
              </button>
            </div>
          )}

          {/* Bottom Row - Image Grid */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-10 gap-4 sm:gap-6 min-h-0 overflow-hidden">
            <div className="md:col-span-4 flex flex-row md:flex-col gap-4 sm:gap-6 h-[120px] sm:h-[200px] md:h-full">
              <div
                onClick={() => openLightbox(0)}
                className="relative group w-1/2 md:w-full h-full md:h-[clamp(130px,16vw,230px)] rounded-[20px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden cursor-pointer border border-[#D7E2EA]/10"
              >
                <img
                  src={gallery ? gallery[0] : images.col1_1}
                  alt={`${name} preview 1`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-black/70 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/20">
                    <Maximize2 size={12} /> Expand
                  </span>
                </div>
              </div>

              <div
                onClick={() => openLightbox(1 % (gallery?.length || 3))}
                className="relative group w-1/2 md:w-full h-full md:flex-1 md:h-[clamp(160px,22vw,340px)] rounded-[20px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden cursor-pointer border border-[#D7E2EA]/10"
              >
                <img
                  src={gallery ? gallery[1] : images.col1_2}
                  alt={`${name} preview 2`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-black/70 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/20">
                    <Maximize2 size={12} /> Expand
                  </span>
                </div>
              </div>
            </div>

            <div
              onClick={() => openLightbox(2 % (gallery?.length || 3))}
              className="relative group md:col-span-6 h-[200px] sm:h-[300px] md:h-full rounded-[20px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden cursor-pointer border border-[#D7E2EA]/10"
            >
              <img
                src={gallery ? gallery[2] : images.col2}
                alt={`${name} preview 3`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-black/70 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/20">
                  <Maximize2 size={12} /> Expand
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {modalIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-md p-4 sm:p-8 flex flex-col justify-between items-center"
          >
            {/* Header */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl flex justify-between items-center text-[#D7E2EA] z-10"
            >
              <div>
                <h4 className="text-lg sm:text-xl font-bold uppercase tracking-wider flex items-center gap-2">
                  {name} <span className="text-red-500 font-normal text-base">— Screenshot {modalIndex + 1} of {allImages.length}</span>
                </h4>
                <p className="text-xs text-[#D7E2EA]/60">{category}</p>
              </div>

              <button
                onClick={closeLightbox}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X size={24} />
              </button>
            </div>

            {/* Main Image Viewer with Navigation */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl flex-1 my-4 flex items-center justify-center overflow-hidden"
            >
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:left-4 z-20 p-3 rounded-full bg-black/60 hover:bg-red-600 text-white transition-colors border border-white/10 cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft size={28} />
              </button>

              <motion.img
                key={modalIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                src={allImages[modalIndex]}
                alt={`${name} Screenshot ${modalIndex + 1}`}
                className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border border-white/10 select-none"
              />

              <button
                onClick={handleNext}
                className="absolute right-2 sm:right-4 z-20 p-3 rounded-full bg-black/60 hover:bg-red-600 text-white transition-colors border border-white/10 cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight size={28} />
              </button>
            </div>

            {/* Bottom Thumbnail Strip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl flex justify-center items-center gap-3 overflow-x-auto py-2 px-4 bg-black/50 rounded-full border border-white/10 backdrop-blur-sm"
            >
              {allImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setModalIndex(index)}
                  className={`relative rounded-lg overflow-hidden border-2 transition-all w-14 h-10 sm:w-18 sm:h-12 flex-shrink-0 cursor-pointer ${
                    modalIndex === index
                      ? "border-red-500 scale-110 shadow-lg shadow-red-500/30"
                      : "border-transparent opacity-50 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

