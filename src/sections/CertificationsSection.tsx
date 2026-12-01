import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Check, Copy, Maximize2, ShieldCheck, X, Download } from "lucide-react";
import FadeIn from "../components/FadeIn";
import ayushCertImg from "../assets/Ayush Certi.jpg";
import ciscoNetworkingImg from "../assets/Cisco_Networking_Basics.jpg";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issuedByLabel: string;
  recipient: string;
  issueDate: string;
  enrolmentCode?: string;
  userVerificationCode?: string;
  verificationNote?: string;
  signatory: string;
  signatoryTitle: string;
  imagePath: string;
  downloadFilename: string;
  skills: string[];
}

const CERTIFICATES: Certificate[] = [
  {
    id: "cisco-networking-basics",
    title: "Cisco Networking Academy - Networking Basics",
    issuer: "Cisco",
    issuedByLabel: "Cisco Networking Academy",
    recipient: "Ayush Parate",
    issueDate: "October 8th, 2026",
    verificationNote: "Verified via Cisco Networking Academy (QR)",
    signatory: "Lynn Bloomer",
    signatoryTitle: "Director, Cisco Networking Academy",
    imagePath: ciscoNetworkingImg,
    downloadFilename: "Ayush_Parate_Cisco_Networking_Basics_Certificate.jpg",
    skills: ["Networking", "IPv4 & IPv6", "Ethernet & Routing", "Network Troubleshooting"]
  },
  {
    id: "deloitte-cyber-simulation",
    title: "Deloitte - Cyber Job Simulation",
    issuer: "Deloitte",
    issuedByLabel: "Deloitte & Forage",
    recipient: "Ayush Parate",
    issueDate: "June 29th, 2025",
    enrolmentCode: "3NDD2gDKLjm76ALiv",
    userVerificationCode: "R3FK2gYP4HNPEYzMP",
    signatory: "Tina McCreery",
    signatoryTitle: "Chief Human Resources Officer, Deloitte",
    imagePath: ayushCertImg,
    downloadFilename: "Ayush_Parate_Deloitte_Cyber_Simulation_Certificate.jpg",
    skills: ["Cyber Security", "Threat Analysis", "Security Architecture", "Practical Auditing"]
  }
];

export default function CertificationsSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const handleCopyCode = (e: React.MouseEvent, cert: Certificate) => {
    e.stopPropagation();
    if (!cert.enrolmentCode) return;
    navigator.clipboard.writeText(cert.enrolmentCode);
    setCopiedId(cert.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (e: React.MouseEvent, cert: Certificate) => {
    e.stopPropagation();
    const link = document.createElement("a");
    link.href = cert.imagePath;
    link.download = cert.downloadFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="certifications" className="relative bg-[#0C0C0C] py-24 sm:py-32 px-6 md:px-10 overflow-hidden">
      <div className="max-w-[1800px] mx-auto">
        <FadeIn delay={0} y={40} className="mb-12 sm:mb-16 text-center lg:text-left">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(2.5rem,10vw,140px)]">
            Certifications
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-16 sm:gap-20">
          {CERTIFICATES.map((cert, index) => {
            const isCopied = copiedId === cert.id;
            return (
              <div key={cert.id} className="w-full max-w-5xl flex flex-col gap-6">
                <FadeIn delay={0.1 + index * 0.05} y={30} className="w-full">
                  <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 border-b border-[#D7E2EA]/10 pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-red-600/10 border border-red-600/20 text-red-500 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                          <ShieldCheck size={14} /> Verified Credential
                        </span>
                        <span className="text-[#D7E2EA]/40 text-xs font-medium">Issued by {cert.issuedByLabel}</span>
                      </div>
                      <h3 className="text-[#D7E2EA] font-bold uppercase text-2xl sm:text-3xl tracking-tighter">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {cert.enrolmentCode && (
                        <button
                          onClick={(e) => handleCopyCode(e, cert)}
                          className="px-4 py-2 bg-[#FFFFFF]/5 hover:bg-[#FFFFFF]/10 border border-[#FFFFFF]/10 rounded-xl text-xs font-bold uppercase tracking-wider text-[#D7E2EA] transition-all flex items-center gap-2"
                          title="Copy Verification Code"
                        >
                          {isCopied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                          <span>{isCopied ? "Code Copied!" : `Code: ${cert.enrolmentCode}`}</span>
                        </button>
                      )}

                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-red-600/20"
                      >
                        <Maximize2 size={14} /> View Full Screen
                      </button>
                    </div>
                  </div>
                </FadeIn>

                {/* Certificate Display Area */}
                <FadeIn delay={0.2 + index * 0.05} className="w-full">
                  <div
                    onClick={() => setSelectedCert(cert)}
                    className="relative cursor-pointer group bg-black rounded-2xl border border-white/10 overflow-hidden shadow-2xl transition-all duration-500 hover:scale-[1.01] hover:border-red-600/40"
                  >
                    <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-slate-900">
                      <img
                        src={cert.imagePath}
                        alt={cert.title}
                        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={(e) => handleDownload(e, cert)}
                            className="p-2.5 bg-black/60 hover:bg-black text-white rounded-full backdrop-blur-md border border-white/20 transition-all"
                            title="Download Certificate"
                          >
                            <Download size={16} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-white">
                            <p className="text-xs text-white/70 uppercase tracking-widest font-semibold">{cert.issuedByLabel}</p>
                            <p className="text-lg font-bold">{cert.title}</p>
                          </div>
                          <div className="px-5 py-2.5 bg-red-600 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-2xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                            <Maximize2 size={16} /> Expand Image
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#121212] p-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <div className="text-sm font-semibold text-white/90">
                          Recipient: <span className="text-white font-bold">{cert.recipient}</span>
                        </div>
                        <div className="text-xs text-[#D7E2EA]/50 mt-0.5">
                          Issued: {cert.issueDate} • Signatory: {cert.signatory} ({cert.signatoryTitle})
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill, idx) => (
                          <span key={idx} className="px-2.5 py-1 bg-white/5 border border-white/10 text-white/80 rounded-md text-xs font-mono">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#121212] text-white rounded-2xl border border-white/10 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            >
              <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
                <div className="flex items-center gap-3">
                  <span className="p-2 bg-red-600/20 text-red-500 rounded-lg">
                    <Award size={20} />
                  </span>
                  <div>
                    <h3 className="font-bold text-lg text-white leading-snug">
                      {selectedCert.title}
                    </h3>
                    <p className="text-xs text-white/50">Issued to {selectedCert.recipient} on {selectedCert.issueDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => handleDownload(e, selectedCert)}
                    className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5"
                    title="Download Image"
                  >
                    <Download size={14} /> Download
                  </button>

                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white/80 hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-8 flex-1 overflow-y-auto flex items-center justify-center bg-black/60">
                <img
                  src={selectedCert.imagePath}
                  alt={selectedCert.title}
                  className="max-h-[65vh] w-auto object-contain rounded-lg shadow-2xl border border-white/10"
                />
              </div>

              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#0A0A0A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="text-xs font-mono text-white/60 space-y-1">
                  {selectedCert.enrolmentCode ? (
                    <>
                      <p>Verification Code: <span className="text-white font-bold">{selectedCert.enrolmentCode}</span></p>
                      {selectedCert.userVerificationCode && (
                        <p>User Code: <span className="text-white font-bold">{selectedCert.userVerificationCode}</span></p>
                      )}
                    </>
                  ) : (
                    <p>{selectedCert.verificationNote || `Issued by ${selectedCert.issuedByLabel}`}</p>
                  )}
                </div>

                {selectedCert.enrolmentCode && (
                  <button
                    onClick={(e) => handleCopyCode(e, selectedCert)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-red-600/20"
                  >
                    {copiedId === selectedCert.id ? <Check size={14} className="text-white" /> : <Copy size={14} />}
                    <span>{copiedId === selectedCert.id ? "Code Copied!" : "Copy Verification Code"}</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

