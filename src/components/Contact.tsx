import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, Mail, Globe, MapPin, CheckCircle2, Shield, 
  Linkedin, Twitter, Github, MessageSquare, Terminal
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setLoading(true);

    // Simulate cryptographic payload synthesis
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 relative z-10 scroll-mt-20">
      
      {/* Background ambient glowing lights */}
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Contact Information HUD */}
          <div className="lg:col-span- così lg:col-span-5 text-left flex flex-col items-start space-y-8">
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-500 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider inline-block">
                COMMUNICATIONS GRID
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                Initialize Connection
              </h2>
              <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed font-normal">
                Ready to transition your legacy cloud pipelines onto high-throughput sovereign agent manifolds? Connect directly with our enterprise architecture group.
              </p>
            </div>

            {/* Direct Information Indicators */}
            <div className="space-y-5 w-full">
              {[
                {
                  icon: <Mail className="w-5 h-5 text-cyan-500" />,
                  title: "Ingress Channel email",
                  body: "architecture@aether.ai",
                  sub: "For institutional security and Spec handshakes"
                },
                {
                  icon: <MapPin className="w-5 h-5 text-indigo-500" />,
                  title: "Core Mesh Headquarters",
                  body: "3000 Antigravity Ringway, Suite 800",
                  sub: "Zurich Operational District, Switzerland"
                },
                {
                  icon: <Shield className="w-5 h-5 text-purple-500" />,
                  title: "PGP Public Fingerprint",
                  body: "A9E8 2D3F 00C8 71B2",
                  sub: "Secured communication reference"
                }
              ].map((info, i) => (
                <div 
                  key={i} 
                  className="p-4 rounded-2xl border border-gray-200/50 dark:border-white/5 bg-white/40 dark:bg-[#07070a]/30 backdrop-blur-md flex gap-4 hover:border-indigo-400/20 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 flex items-center justify-center shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-gray-400 tracking-wider mb-0.5 block">{info.title}</span>
                    <p className="text-sm font-bold text-gray-900 dark:text-gray-100 font-mono select-all">{info.body}</p>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 font-normal mt-0.5">{info.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Connection Row */}
            <div className="space-y-3.5 w-full pt-4 border-t border-gray-100 dark:border-white/5">
              <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase font-bold">DECENTRALIZED SOCIALS</span>
              <div className="flex gap-4">
                {[
                  { icon: <Twitter className="w-4 h-4" />, href: "#", name: "X/Twitter" },
                  { icon: <Github className="w-4 h-4" />, href: "#", name: "GitHub" },
                  { icon: <Linkedin className="w-4 h-4" />, href: "#", name: "LinkedIn" },
                  { icon: <MessageSquare className="w-4 h-4" />, href: "#", name: "Slack Devs" }
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    aria-label={social.name}
                    className="w-10 h-10 rounded-full border border-gray-200/80 dark:border-white/10 bg-white/50 dark:bg-white/2 hover:bg-indigo-500 hover:text-white dark:hover:bg-cyan-500 dark:hover:text-black hover:-translate-y-1 transition-all duration-300 flex items-center justify-center text-gray-500 dark:text-gray-400"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Handshake Form */}
          <div className="lg:col-span-7 w-full flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-[580px] rounded-3xl border border-gray-200 dark:border-white/10 bg-white/40 dark:bg-black/40 backdrop-blur-xl p-8 shadow-2xl relative overflow-hidden text-left"
            >
              {/* Top gradient highlight strip */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-cyan-400 to-indigo-500" />
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200/50 dark:border-white/5">
                      <span className="text-[10px] font-mono text-cyan-400 tracking-widest uppercase font-bold">PORT_8080 HANDSHAKE REQUEST</span>
                      <Terminal className="w-4 h-4 text-gray-400" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 font-mono">Your Name <span className="text-indigo-400">*</span></label>
                        <input
                          id="name"
                          type="text"
                          required
                          placeholder="e.g. Seraphina Vance"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-white/10 bg-white/30 dark:bg-black/20 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white dark:focus:bg-black/50 transition-all shadow-inner"
                        />
                      </div>

                      {/* Email input */}
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 font-mono">Enterprise Email <span className="text-indigo-400">*</span></label>
                        <input
                          id="email"
                          type="email"
                          required
                          placeholder="vance@novatech.co"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-white/10 bg-white/30 dark:bg-black/20 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white dark:focus:bg-black/50 transition-all shadow-inner"
                        />
                      </div>
                    </div>

                    {/* Company input */}
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-xs uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 font-mono">Institutional Company <span className="text-gray-400">(Optional)</span></label>
                      <input
                        id="company"
                        type="text"
                        placeholder="Novatech Global Plc"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 dark:border-white/10 bg-white/30 dark:bg-black/20 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white dark:focus:bg-black/50 transition-all shadow-inner"
                      />
                    </div>

                    {/* Message text-area */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400 font-mono">Payload Requirements <span className="text-indigo-400">*</span></label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        placeholder="Describe your current load metrics, compute requirements, or architectural objectives."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 dark:border-white/10 bg-white/30 dark:bg-black/20 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white dark:focus:bg-black/50 transition-all shadow-inner resize-none"
                      />
                    </div>

                    {/* Submit CTA button */}
                    <button
                      id="contact-submit-btn"
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:shadow-lg hover:shadow-indigo-500/20 active:translate-y-0 hover:-translate-y-0.5 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
                    >
                      {loading ? (
                        <div className="flex items-center gap-2.5 font-mono text-xs">
                          <span className="w-4 h-4 rounded-full border border-white border-t-transparent animate-spin" />
                          <span>SECURE_COMPACT_TRANSMITTING...</span>
                        </div>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Compile & Transfer Payload</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-prompt"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 text-center space-y-5"
                  >
                    <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 mx-auto rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-emerald-500 animate-bounce" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-gray-800 dark:text-white uppercase tracking-wider">Payload Captured</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-normal">
                        Your operational requirements have been successfully serialized and verified through sentinel security handshake layers.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 dark:bg-black/40 border border-gray-200/50 dark:border-white/5 rounded-2xl text-left text-[10px] font-mono space-y-1">
                      <p className="text-indigo-400">&gt; Connection: RESOLVED</p>
                      <p className="text-cyan-400">&gt; Secure Token hash: c8a_ee01ff_7b2</p>
                      <p className="text-gray-400">&gt; Status: Architecture group notified (ETA &lt; 3 hours)</p>
                    </div>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-full border border-gray-200 dark:border-white/10 text-xs font-bold text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
                    >
                      Reset Handshake
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
