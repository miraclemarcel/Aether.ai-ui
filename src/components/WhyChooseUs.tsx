import { useState } from 'react';
import { motion } from 'motion/react';
import { STATS_LIST } from '../data';
import { Zap, HelpCircle, RefreshCw, BarChart2 } from 'lucide-react';

export default function WhyChooseUs() {
  const [loadTier, setLoadTier] = useState<number>(50); // in Million ops/sec

  // Calculate simulated parameters
  const calculatedLatency = Math.min((12.4 + (loadTier * 0.08)), 25.0).toFixed(2);
  const calculatedBandwidth = (loadTier * 1.8).toFixed(1);
  const carbonImpact = (loadTier * 0.04).toFixed(3);

  return (
    <section className="py-24 px-6 relative z-10 border-b border-gray-100 dark:border-white/5 bg-gray-50/20 dark:bg-black/10 overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        
        {/* Title & Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-center">
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full w-fit mb-4">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-blue-500 dark:text-blue-400">TELEMETRY BENCHMARKS</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 font-display">
              Empirical Auditing. <br />No Simulating.
            </h2>
            <p className="text-gray-650 dark:text-white/50 text-base md:text-lg leading-relaxed font-normal">
              Aether AI operates on bare-metal decentralized server meshes. Industry agencies independently verify our telemetry feeds every single millisecond.
            </p>
          </div>
          
          <div className="lg:col-span-6 text-left lg:text-right">
            <div className="inline-flex gap-3 px-4 py-2 rounded-full bg-gray-150/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono font-bold text-gray-700 dark:text-gray-300">
                LATEST CONTINUOUS AUDIT REPORT SECURED BY SENTINEL v3
              </span>
            </div>
          </div>
        </div>

        {/* Stats Row Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {STATS_LIST.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group p-6 rounded-3xl border border-gray-200/50 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-md text-left hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono text-blue-500 dark:text-blue-400 font-bold border border-blue-500/20 px-2 py-0.5 rounded-full bg-blue-500/5 uppercase">
                  {stat.trend}
                </span>
                <BarChart2 className="w-4 h-4 text-gray-400 opacity-40 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-2 font-display">
                {stat.value}
              </h3>
              
              <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1 leading-snug">
                {stat.label}
              </p>
              
              <p className="text-xs text-gray-500 dark:text-white/40">
                {stat.subtext}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Latency Estimator Dashboard Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-gray-200/50 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-md p-8 lg:p-10 text-left relative overflow-hidden shadow-2xl"
        >
          {/* Top colored aesthetic streak */}
          <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-400 via-indigo-505 to-violet-500" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-mono text-blue-500 dark:text-blue-400 font-bold tracking-widest uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span>INTERACTIVE LOAD BLUEPRINTING</span>
              </span>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight font-display">
                Simulate your AI workload scaling instantly
              </h3>
              <p className="text-sm text-gray-500 dark:text-white/40 leading-relaxed font-normal">
                Drag the calculator scale to simulate high-concurrency model synthesis queries. See how our bare-metal backplane holds latency parameters steady under peak operational pressure.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 items-center bg-gray-100/50 dark:bg-black/20 p-6 rounded-2xl border border-gray-200/50 dark:border-white/5">
              
              {/* Slider Panel */}
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-650 dark:text-gray-400">Target Scale:</span>
                  <span className="text-blue-500 dark:text-blue-400 font-bold">{loadTier}M operations / s</span>
                </div>
                
                {/* Visual input bar */}
                <input
                  id="metric-load-slider"
                  type="range"
                  min="5"
                  max="120"
                  value={loadTier}
                  onChange={(e) => setLoadTier(Number(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />

                <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                  <span>5M (Light SaaS)</span>
                  <span>120M (HFT Conglomerate)</span>
                </div>
              </div>

              {/* Outputs Displays */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-center">
                  <p className="text-[10px] text-gray-450 dark:text-white/40 uppercase font-bold tracking-widest">LATENCY</p>
                  <p className="text-base font-extrabold font-mono text-blue-500 dark:text-blue-400 mt-1">{calculatedLatency}ms</p>
                </div>
                <div className="p-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-center">
                  <p className="text-[10px] text-gray-450 dark:text-white/40 uppercase font-bold tracking-widest">BANDWIDTH</p>
                  <p className="text-base font-extrabold font-mono text-indigo-500 dark:text-indigo-400 mt-1">{calculatedBandwidth}Gb</p>
                </div>
                <div className="p-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-center">
                  <p className="text-[10px] text-gray-450 dark:text-white/40 uppercase font-bold tracking-widest">CO2 / KG/D</p>
                  <p className="text-lg font-extrabold font-mono text-emerald-400 mt-1">{carbonImpact}</p>
                </div>
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
