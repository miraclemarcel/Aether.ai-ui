import { motion } from 'motion/react';
import { Target, Compass, CornerDownRight, ShieldAlert } from 'lucide-react';

export default function MissionVision() {
  return (
    <section className="py-20 px-6 relative z-10 border-b border-gray-100 dark:border-white/5 bg-gray-50/10 dark:bg-black/5 overflow-hidden">
      
      {/* Decorative localized ambient glowing gradient */}
      <div className="absolute top-1/2 left-2/3 -translate-y-1/2 w-80 h-80 bg-cyan-600/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-widest text-[#6366f1] dark:text-[#a5b4fc] uppercase mb-3">CONVICTION MODEL</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Operational Anchors for a Connected Tomorrow
          </h2>
        </div>

        {/* Dual Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Card 1: The Corporate Mission */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative rounded-3xl border border-gray-200/60 dark:border-white/10 bg-white/40 dark:bg-black/40 backdrop-blur-xl p-8 lg:p-12 text-left hover:border-indigo-500/30 dark:hover:border-cyan-500/30 transition-all duration-500 shadow-xl overflow-hidden"
          >
            {/* Visual gradient accent */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-cyan-400 to-indigo-500 opacity-60 group-hover:opacity-100 transition-opacity" />

            {/* Glowing orb backdrop inside card */}
            <div className="absolute -right-16 -bottom-16 w-40 h-40 bg-indigo-500/5 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />

            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center border border-indigo-200/50 dark:border-indigo-500/20 shadow-sm">
                <Target className="w-5 h-5 text-indigo-500 group-hover:rotate-12 transition-transform duration-500" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-indigo-500 dark:text-indigo-400 font-bold uppercase">SECTION 5.A</span>
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">Our Enterprise Mission</h3>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-8">
              To engineer the absolute industry benchmark for sovereign cognitive compute. 
              We empower global conglomerates to transition seamlessly off static manual databases 
              and onto dynamic, self-healing, federated neural workflows equipped with impenetrable 
              operational security guardrails.
            </p>

            <ul className="space-y-3.5 text-xs text-gray-500 dark:text-gray-400">
              <li className="flex items-center gap-2.5">
                <CornerDownRight className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>Deterministic latency boundaries (&lt; 20ms global edge)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CornerDownRight className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>100% data residency and sovereign compliance control</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CornerDownRight className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>Zero-downtime compiler hot swapping on live structures</span>
              </li>
            </ul>
          </motion.div>

          {/* Card 2: The Cosmic Vision */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="group relative rounded-3xl border border-gray-200/60 dark:border-white/10 bg-white/40 dark:bg-black/40 backdrop-blur-xl p-8 lg:p-12 text-left hover:border-purple-500/30 dark:hover:border-purple-500/30 transition-all duration-500 shadow-xl overflow-hidden"
          >
            {/* Visual gradient accent */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-purple-500 to-pink-500 opacity-60 group-hover:opacity-100 transition-opacity" />

            {/* Glowing orb backdrop inside card */}
            <div className="absolute -right-16 -bottom-16 w-40 h-40 bg-purple-500/5 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />

            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center border border-purple-200/50 dark:border-purple-500/20 shadow-sm">
                <Compass className="w-5 h-5 text-purple-500 group-hover:rotate-12 transition-transform duration-500" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-purple-500 dark:text-purple-400 font-bold uppercase">SECTION 5.B</span>
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">Our Strategic Vision</h3>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-8">
              To form a completely decentralized, global digital mesh of self-organizing knowledge pools. 
              As billions of remote devices interact with our network, they dynamically train localized 
              embedding spaces, giving rise to an omnipresent, federated, and proactive global brain 
              that resolves industrial bottlenecks autonomously.
            </p>

            <ul className="space-y-3.5 text-xs text-gray-500 dark:text-gray-400">
              <li className="flex items-center gap-2.5">
                <CornerDownRight className="w-4 h-4 text-purple-500 shrink-0" />
                <span>Interconnected global swarm layers (100M+ nodes)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CornerDownRight className="w-4 h-4 text-purple-500 shrink-0" />
                <span>Self-evolving semantic structures adapting to query behaviors</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CornerDownRight className="w-4 h-4 text-purple-500 shrink-0" />
                <span>Post-compute carbon neutrality based on predictive cooling</span>
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
