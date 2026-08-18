import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Github, Linkedin, MapPin, Send, Phone, Youtube, Instagram, CheckCircle2, Loader2 } from "lucide-react";
import FadeIn from "../components/FadeIn";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="bg-[#0C0C0C] py-24 sm:py-32 px-6 md:px-10 relative z-20 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D7E2EA]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Info */}
          <div>
            <FadeIn y={30}>
              <h2 className="text-[#D7E2EA] font-black uppercase text-[clamp(2.5rem,8vw,80px)] leading-tight mb-8">
                Let's <br /> <span className="text-[#D7E2EA]/40">Connect</span>
              </h2>
              <p className="text-[#D7E2EA]/60 text-lg max-w-md mb-12 leading-relaxed">
                Whether you have a question, a project proposal, or just want to say hi, feel free to reach out. I'm always open to new opportunities and collaborations.
              </p>
            </FadeIn>

            <div className="space-y-8">
              {[
                { icon: Mail, label: "Email", value: "rush4ayush@gmail.com", href: "mailto:rush4ayush@gmail.com" },
                { icon: Phone, label: "Phone", value: "+91 8689899026", href: "tel:+918689899026" },
                { icon: Youtube, label: "Youtube Channel", value: "Bug Bounty Base", href: "https://www.youtube.com/channel/UCCzYEzXDGkFZ-dm5yvlbO6w" },
                { icon: MapPin, label: "Location", value: "Mumbai, Maharashtra, India", href: "#" },
              ].map((item, i) => (
                <FadeIn key={i} delay={0.1 + i * 0.1} x={-20}>
                  <a 
                    href={item.href}
                    className="flex items-center gap-6 group hover:translate-x-2 transition-transform duration-300"
                  >
                    <div className="w-12 h-12 rounded-full border border-[#D7E2EA]/10 flex items-center justify-center group-hover:bg-[#D7E2EA] group-hover:border-[#D7E2EA] transition-colors">
                      <item.icon className="w-5 h-5 text-[#D7E2EA] group-hover:text-[#0C0C0C] transition-colors" />
                    </div>
                    <div>
                      <span className="block text-[#D7E2EA]/40 text-xs uppercase font-bold tracking-widest mb-1">{item.label}</span>
                      <span className="text-[#D7E2EA] font-medium text-lg">{item.value}</span>
                    </div>
                  </a>
                </FadeIn>
              ))}
            </div>

            {/* Social Links */}
            <FadeIn delay={0.5} y={20} className="mt-16 flex gap-6">
              {[
                { icon: Github, href: "https://github.com/Ayush-Parate" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/ayush-parate-04302426a?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
                { icon: Instagram, href: "https://www.instagram.com/a_y_u_s_h_1712?igsh=MWpsZzBqaGo3enN6aw==" },
                { icon: Youtube, href: "https://www.youtube.com/channel/UCCzYEzXDGkFZ-dm5yvlbO6w" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-14 h-14 rounded-full border border-[#D7E2EA]/10 flex items-center justify-center hover:bg-[#D7E2EA]/5 transition-colors"
                >
                  <social.icon className="w-6 h-6 text-[#D7E2EA]" />
                </a>
              ))}
            </FadeIn>
          </div>

          {/* Right Column: Form */}
          <FadeIn delay={0.2} x={20}>
            <div className="bg-[#151515] p-8 sm:p-12 rounded-[32px] border border-[#D7E2EA]/5 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="py-10 text-center flex flex-col items-center justify-center space-y-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10">
                      <CheckCircle2 size={44} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-[#D7E2EA] font-bold text-2xl uppercase tracking-wider">
                        Message Sent!
                      </h3>
                      <p className="text-[#D7E2EA]/70 text-sm max-w-sm leading-relaxed mx-auto">
                        Thank you for reaching out! Your message has been sent successfully. I'll get back to you as soon as possible.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-4 px-6 py-3 bg-[#D7E2EA]/10 hover:bg-[#D7E2EA]/20 text-[#D7E2EA] font-semibold text-xs uppercase tracking-widest rounded-xl transition-colors border border-[#D7E2EA]/15 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <label className="text-[#D7E2EA]/40 text-xs uppercase font-bold tracking-widest ml-1">Name</label>
                      <input 
                        type="text" 
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                        placeholder="Enter your name"
                        className="w-full bg-transparent border border-[#D7E2EA]/10 rounded-2xl px-6 py-4 text-[#D7E2EA] placeholder:text-[#D7E2EA]/20 focus:outline-none focus:border-[#D7E2EA] transition-colors"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-[#D7E2EA]/40 text-xs uppercase font-bold tracking-widest ml-1">Email</label>
                      <input 
                        type="email" 
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                        placeholder="Enter your email"
                        className="w-full bg-transparent border border-[#D7E2EA]/10 rounded-2xl px-6 py-4 text-[#D7E2EA] placeholder:text-[#D7E2EA]/20 focus:outline-none focus:border-[#D7E2EA] transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[#D7E2EA]/40 text-xs uppercase font-bold tracking-widest ml-1">Message</label>
                      <textarea 
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({...formState, message: e.target.value})}
                        placeholder="What's on your mind?"
                        className="w-full bg-transparent border border-[#D7E2EA]/10 rounded-2xl px-6 py-4 text-[#D7E2EA] placeholder:text-[#D7E2EA]/20 focus:outline-none focus:border-[#D7E2EA] transition-colors resize-none"
                      />
                    </div>

                    <button 
                      disabled={isSubmitting}
                      className="w-full bg-[#D7E2EA] text-[#0C0C0C] font-bold uppercase tracking-widest py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin text-[#0C0C0C]" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}

