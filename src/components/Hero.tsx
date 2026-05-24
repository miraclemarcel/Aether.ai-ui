import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Terminal, Cpu, ShieldCheck, Zap, Server } from 'lucide-react';

export default function Hero() {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  // Simulated node parameters
  const nodes = [
    { id: 'us-west', name: 'US-WEST (Inference Node)', latency: '8.4ms', status: 'Optimal', throughput: '124k/s' },
    { id: 'eu-central', name: 'EU-CENTRAL (Security Grid)', latency: '12.1ms', status: 'Secure', throughput: '98k/s' },
    { id: 'ap-east', name: 'AP-EAST (Knowledge Array)', latency: '14.0ms', status: 'Computing', throughput: '84k/s' },
  ];

  return (
    <section className="relative min-h-screen pt-36 pb-20 px-6 overflow-hidden flex flex-col justify-center items-center">
      {/* Background visual glows unique to hero */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[700px] h-[350px] md:h-[600px] bg-gradient-to-tr from-cyan-500/10 via-indigo-600/10 to-transparent rounded-full blur-[80px] md:blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left: Headline & Actions */}
        <div className="lg:col-span-7 flex flex-col text-left items-start">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full w-fit mb-6 shadow-sm"
          >
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-widest font-bold text-blue-500 dark:text-blue-400">v3.4 Neural Engine Live</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[0.95] tracking-tight mb-6 text-gray-900 dark:text-white font-display"
          >
            Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400 font-extrabold">Future</span> of Enterprise Intel.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-gray-600 dark:text-white/50 max-w-lg mb-8 leading-relaxed font-normal"
          >
            Scalable AI infrastructure designed for the next generation of digital giants. Deploy, monitor, and scale intelligent workflows across global cloud systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            {/* Primary Action Button */}
            <a
              id="request-access-cta"
              href="#contact"
              className="px-8 py-4 bg-blue-600 rounded-xl font-bold text-lg text-white shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:bg-blue-500 hover:-translate-y-0.5 active:translate-y-0 transition-all text-center flex items-center justify-center gap-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Secondary Technical Specs Action */}
            <a
              id="technical-docs-cta"
              href="#infrastructure"
              className="px-8 py-4 bg-gray-100 border border-gray-200 dark:bg-white/5 dark:border-white/10 rounded-xl font-bold text-lg text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0 transition-all text-center flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <Terminal className="w-4 h-4" />
              <span>Request Demo</span>
            </a>
          </motion.div>

          {/* Micro-Features Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-6 pt-12 mt-12 border-t border-gray-200/50 dark:border-white/5 w-full text-gray-500 dark:text-gray-500 text-xs uppercase tracking-wider font-semibold"
          >
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-500" />
              <span>Sovereign GPU</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              <span>ISO 27001</span>
            </div>
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-purple-500" />
              <span>Zero-K Leakage</span>
            </div>
          </motion.div>
        </div>

        {/* Right: Immersive Futuristic Floating Dashboard */}
        <div className="lg:col-span-5 relative w-full flex justify-center py-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="w-full max-w-[450px] relative rounded-3xl border border-gray-200/50 dark:border-white/15 bg-white/70 dark:bg-white/5 backdrop-blur-md p-6 shadow-2xl overflow-hidden group/card hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-300"
          >
            {/* Holographic scanning laser line */}
            <div className="absolute top-0 left-0 w-full h-[1.5px] bg-cyan-400 opacity-60 dark:opacity-80 shadow-[0_0_15px_#22d3ee] animate-[scan_6s_infinite_linear]" style={{
              backgroundImage: 'linear-gradient(to right, transparent, #22d3ee, transparent)'
            }} />

            {/* Glowing dot grid decorations inside the card */}
            <div className="absolute right-3 top-3 opacity-25 flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            </div>

            {/* Simulated Server Banner */}
            <div className="flex items-center gap-3 mb-6 border-b border-gray-200/50 dark:border-white/5 pb-4">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center">
                <Server className="w-3.5 h-3.5 text-indigo-500 dark:text-cyan-400" />
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">AETHER-CORE-SERVER</p>
                <p className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">STATUS: INFERENCE ACTIVE</p>
              </div>
            </div>

            {/* Interactive Nodes Selection */}
            <div className="space-y-3 mb-6 text-left">
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Edge Host Ingress</p>
              {nodes.map((node) => (
                <div
                  key={node.id}
                  onMouseEnter={() => setActiveNode(node.id)}
                  onMouseLeave={() => setActiveNode(null)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    activeNode === node.id
                      ? 'bg-gradient-to-r from-cyan-500/5 to-indigo-500/5 border-cyan-500/30 shadow-[0_4px_20px_rgba(34,211,238,0.06)]'
                      : 'bg-gray-50/50 dark:bg-white/2 border-gray-200/50 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">{node.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                      {node.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 dark:text-gray-400">
                    <span>latency: <span className="text-cyan-400 font-bold">{activeNode === node.id ? '4.8ms' : node.latency}</span> *boosted</span>
                    <span>throughput: {node.throughput}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Real-time Visual Compiler Feedback */}
            <div className="p-3 bg-gray-950 rounded-xl font-mono text-[10px] text-gray-400 text-left relative overflow-hidden">
              <div className="flex justify-between border-b border-white/5 pb-1.5 mb-2">
                <span className="text-cyan-500">_terminal_feedback</span>
                <span className="text-purple-400 font-bold hover:scale-[1.02] cursor-pointer" onClick={() => setActiveNode('us-west')}>RECOMPILE</span>
              </div>
              <p className="text-indigo-400">&gt; Aether_Compiler initialized successfully...</p>
              <p className="text-emerald-400">&gt; Loaded weights for GPT-L14 (84B nodes)</p>
              <p className="text-gray-400">&gt; Routing latency mapping completed in 1.4 microseconds</p>
              <p className="text-yellow-400">&gt; Core thermal values: 34 °C (Secure limits)</p>
            </div>
          </motion.div>

          {/* Secondary floating background orbs behind dashboard */}
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-purple-500/10 dark:bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
