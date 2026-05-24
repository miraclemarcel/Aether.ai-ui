import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate API compile handshakes
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail('');
    }, 1200);
  };

  return (
    <section className="py-24 px-6 relative z-10 border-b border-gray-100 dark:border-white/5 overflow-hidden">
      
      {/* Decorative localized visual orb backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[700px] h-[350px] md:h-[400px] bg-gradient-to-tr from-cyan-500/5 via-violet-600/5 to-transparent rounded-full blur-[90px] md:blur-[130px] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full text-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-gray-200/80 dark:border-white/10 bg-white/40 dark:bg-black/30 backdrop-blur-xl p-8 md:p-12 shadow-2xl overflow-hidden relative"
        >
          {/* Top glowing laser line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600" />

          {/* Icon Header */}
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 mx-auto flex items-center justify-center mb-6 text-indigo-500 dark:text-cyan-400">
            <Mail className="w-5 h-5" />
          </div>

          <p className="text-[10px] font-mono tracking-widest text-[#6366f1] dark:text-[#a5b4fc] font-bold uppercase mb-3">SECURE NEWSLETTER INGRESS</p>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
            Subscribe to the Tomorrow Feed
          </h2>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto mb-8 font-normal leading-relaxed">
            Get high-fidelity technical digests covering edge compiling vectors, multi-agent scaling strategies, and sovereign cryptographical deployments directly in your inbox.
          </p>

          <AnimatePresence mode="wait">
            {!subscribed ? (
              <motion.form
                key="subscribe-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="max-w-md mx-auto flex flex-col sm:flex-row items-stretch gap-3 justify-center"
              >
                <div className="relative flex-1">
                  <input
                    id="newsletter-email-input"
                    type="email"
                    required
                    placeholder="Enter enterprise email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-5 py-3.5 rounded-full text-sm border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-[#060608]/50 focus:outline-none focus:border-cyan-500/50 dark:focus:border-cyan-400/50 text-gray-800 dark:text-white dark:placeholder-gray-600 transition-colors shadow-inner"
                  />
                </div>

                <button
                  id="newsletter-submit-btn"
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3.5 rounded-full text-sm font-semibold bg-gray-950 text-white hover:bg-gray-900 dark:bg-white dark:text-black dark:hover:bg-white/90 shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer shrink-0 transition-all duration-300"
                >
                  {loading ? (
                    <span className="w-4 h-4 rounded-full border border-current border-t-transparent animate-spin" />
                  ) : (
                    <>
                      <span>Construct Connection</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-5 max-w-md mx-auto bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex flex-col items-center gap-2 text-center"
              >
                <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                <h4 className="text-sm font-bold text-gray-800 dark:text-gray-100 uppercase tracking-widest mt-1">Connection Established</h4>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-normal leading-relaxed">
                  Your address is securely coupled to our feed. We will transmit our first vector telemetry compile within 24 hours.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trust Disclaimer */}
          <div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-gray-400 font-mono">
            <ShieldAlert className="w-3.5 h-3.5 text-[#6366f1]" />
            <span>ENCRYPTED RESIDENCY BY SENTINEL CRYPTOGRAPHY. ZERO SPAM PROMISE.</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
