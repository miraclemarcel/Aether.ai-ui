import { motion } from 'motion/react';
import { Network, Sparkles, Sliders, PlayCircle } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 px-6 relative z-10 border-b border-gray-100 dark:border-white/5 overflow-hidden">
      
      {/* Decorative localized glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Dynamic innovation description */}
        <div className="lg:col-span-6 text-left flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-600 dark:text-purple-400 text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <span>ENGINEERING PARADIGM</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-white"
          >
            Sovereign Intelligence <br />
            Built for High-Velocity Growth.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-600 dark:text-gray-400 text-base md:text-lg mb-8 leading-relaxed font-normal"
          >
            Aether AI was established to bridge the gap between complex raw AI research and rugged, 
            resilient cloud execution systems. We believe high-dimension machine intelligence 
            should run with the same industrial safety, precision, and efficiency as a Swiss timepiece.
          </motion.p>

          {/* List of high-end differentiators */}
          <div className="space-y-5 w-full">
            {[
              { 
                icon: <Network className="w-5 h-5 text-cyan-500" />, 
                title: "Decentralized Sovereign Meshes", 
                body: "Compile localized models that run continuously even during partial network blackouts." 
              },
              { 
                icon: <Sparkles className="w-5 h-5 text-indigo-500" />, 
                title: "Zero-Latency Guardrails", 
                body: "Our patent-pending dual-ring security filters prevent bad synthetic execution outputs instantly." 
              },
              { 
                icon: <Sliders className="w-5 h-5 text-purple-500" />, 
                title: "Flexible Weight Management", 
                body: "Seamlessly switch operational weights across active clusters with no cold-starts." 
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-white/2 transition-colors duration-300"
              >
                <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase tracking-widest mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Animated Card Visualization */}
        <div className="lg:col-span-6 relative flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[480px] rounded-3xl border border-gray-200/80 dark:border-white/10 bg-white/30 dark:bg-white/2 backdrop-blur-xl p-6 shadow-xl relative"
          >
            {/* Soft decorative background circles */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl" />

            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-bold uppercase">SECURE ENVIRONMENT FEED</span>
              <PlayCircle className="w-4 h-4 text-gray-400 animate-spin" style={{ animationDuration: '4s' }} />
            </div>

            {/* Simulated Server Grid Visual */}
            <div className="grid grid-cols-5 gap-2.5 mb-6">
              {Array.from({ length: 15 }).map((_, i) => {
                const colors = [
                  'bg-cyan-500/20 border-cyan-500/40 text-cyan-500',
                  'bg-indigo-500/20 border-indigo-500/40 text-indigo-500',
                  'bg-purple-500/20 border-purple-500/40 text-purple-500',
                  'bg-gray-200/50 dark:bg-white/5 border-gray-300 dark:border-white/10 text-gray-400'
                ];
                // Select patterns to mimic active nodes
                const choice = i % 4 === 1 ? colors[0] : i % 4 === 2 ? colors[1] : i % 5 === 0 ? colors[2] : colors[3];
                return (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.15 }}
                    className={`h-11 rounded-lg border flex flex-col items-center justify-center font-mono text-[9px] font-bold ${choice}`}
                  >
                    <span>S{i+1}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-current mt-1 animate-pulse" />
                  </motion.div>
                );
              })}
            </div>

            {/* Spec Panel */}
            <div className="p-4 bg-gray-50 dark:bg-black/40 border border-gray-200/50 dark:border-white/5 rounded-2xl text-left space-y-3">
              <div className="flex justify-between text-xs border-b border-gray-200/50 dark:border-white/5 pb-2">
                <span className="font-semibold text-gray-500 dark:text-gray-400">Security Ingress:</span>
                <span className="font-mono text-cyan-500 font-bold">128-Bit PolyHandshake</span>
              </div>
              <div className="flex justify-between text-xs border-b border-gray-200/50 dark:border-white/5 pb-2">
                <span className="font-semibold text-gray-500 dark:text-gray-400">Execution Hash:</span>
                <span className="font-mono text-indigo-400">9c8_ae2_d3f_00x</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-gray-500 dark:text-gray-400">Continuous Sync:</span>
                <span className="font-mono text-gray-800 dark:text-gray-100 font-bold">ACTIVE (100% Core)</span>
              </div>
            </div>
            
          </motion.div>
        </div>

      </div>
    </section>
  );
}
