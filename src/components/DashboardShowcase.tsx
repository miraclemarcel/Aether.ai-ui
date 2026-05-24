import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, Shield, Cpu, RefreshCw, Layers, CheckCircle, 
  Sparkles, Terminal, Activity, ArrowUpRight, Play, AlertTriangle 
} from 'lucide-react';

export default function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState<'swarms' | 'telemetry' | 'security'>('swarms');

  // Simulated live logs matching the current tab
  const getLogs = () => {
    switch (activeTab) {
      case 'swarms':
        return [
          { time: '20:11:02', msg: 'Swarm #108 compiled successfully (48 execution paths)' },
          { time: '20:11:04', msg: 'Re-allocating inference capacity to US-EAST-1 cluster' },
          { time: '20:11:08', msg: 'Sovereign cluster weights successfully loaded into memory' },
        ];
      case 'telemetry':
        return [
          { time: '20:11:01', msg: 'Latency threshold analyzed: average delta is -4.2ms' },
          { time: '20:11:03', msg: 'Thermal signature holds constant at conservative limits' },
          { time: '20:11:09', msg: 'Automatic optimization sweep executed' },
        ];
      case 'security':
        return [
          { time: '20:11:00', msg: 'Dual-Vector validation matching is 100% complete' },
          { time: '20:11:05', msg: 'Security Block: Blocked 1 suspect injection query at root' },
          { time: '20:11:07', msg: 'Cert handshakes successfully completed with Sentinel ring' },
        ];
    }
  };

  return (
    <section id="showcase" className="py-24 px-6 relative z-10 border-b border-gray-100 dark:border-white/5 scroll-mt-20">
      
      {/* Decorative localized visual orbs behind showcase card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-cyan-500/5 via-purple-600/5 to-transparent rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-widest text-[#6366f1] dark:text-[#a5b4fc] uppercase mb-3">PRODUCT PREVIEW</p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
            An Uncompromising Interface
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg leading-relaxed font-normal">
            Take complete control of decentralized network intelligence. Standardized workspace consoles crafted with sleek metrics, direct code access, and zero friction.
          </p>
        </div>

        {/* Dashboard Frame Container with border glow */}
        <div className="rounded-3xl border border-gray-200/80 dark:border-white/10 bg-white/40 dark:bg-black/40 backdrop-blur-xl overflow-hidden shadow-2xl shadow-indigo-500/5">
          
          {/* Dashboard Control Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center px-6 py-4 border-b border-gray-200/60 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 gap-4">
            
            {/* Left Mock buttons simulating Mac frame controls */}
            <div className="flex items-center gap-6">
              <div className="flex gap-1.5 shrink-0">
                <span className="w-3 h-3 rounded-full bg-red-500/30 dark:bg-red-500/20" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/30 dark:bg-yellow-500/20" />
                <span className="w-3 h-3 rounded-full bg-green-500/30 dark:bg-green-500/20" />
              </div>
              
              {/* Tab Selector Buttons */}
              <div className="flex gap-2 bg-gray-100 dark:bg-[#060608] p-1 rounded-xl">
                {(['swarms', 'telemetry', 'security'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                      activeTab === tab 
                        ? 'bg-white text-gray-950 dark:bg-white/10 dark:text-white shadow-sm font-semibold' 
                        : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white'
                    }`}
                  >
                    {tab === 'swarms' && 'Autonomous Swarms'}
                    {tab === 'telemetry' && 'Live Telemetry'}
                    {tab === 'security' && 'Guardrails'}
                  </button>
                ))}
              </div>
            </div>

            {/* Right-hand telemetry indicator */}
            <div className="flex items-center gap-3 self-end sm:self-auto text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-gray-600 dark:text-gray-400">SYNC_STATUS:</span>
              <span className="text-emerald-500 font-bold uppercase">100% OPERATIONAL</span>
            </div>

          </div>

          {/* Interactive Content Block based on active tab */}
          <div className="p-6 lg:p-10 text-left">
            <AnimatePresence mode="wait">
              {activeTab === 'swarms' && (
                <motion.div
                  key="swarms"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  
                  {/* Left stats & list */}
                  <div className="lg:col-span-4 space-y-6">
                    <div className="space-y-2">
                      <p className="text-[10px] font-mono text-cyan-500 tracking-widest uppercase font-bold">CORE ORCHESTRATION PANEL</p>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Active Agent Swarms</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-normal">
                        Decentralized models dynamically coordinating to execute complex pipeline tasks like load estimation, logic routing, and translation sweeps.
                      </p>
                    </div>

                    {/* KPI Widget */}
                    <div className="p-4 rounded-2xl bg-gray-50 dark:bg-black/30 border border-gray-200/50 dark:border-white/5 space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-gray-500">Node Load Allocation:</span>
                        <span className="font-mono text-indigo-400 font-bold">1,402 Gflops</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-gray-500">Autonomous Tasks Completed:</span>
                        <span className="font-mono text-emerald-400 font-bold">99.982%</span>
                      </div>
                      <div className="flex justify-between items-center text-xs pb-1 border-b border-gray-200/50 dark:border-white/5">
                        <span className="font-semibold text-gray-500">Average Node Latency:</span>
                        <span className="font-mono text-cyan-400 font-bold">8.4ms (US-EAST)</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-gray-500">Swarm Memory Status:</span>
                        <span className="font-mono text-cyan-400 font-bold">OK - Solidify</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Beautiful Interactive Vector Graph Visual */}
                  <div className="lg:col-span-8 p-6 bg-gray-50/50 dark:bg-[#050508]/50 border border-gray-200/50 dark:border-white/5 rounded-2xl relative min-h-[220px] flex flex-col justify-end">
                    <div className="absolute top-4 left-4 z-10 text-[9px] font-mono text-gray-400 uppercase tracking-widest">
                      ACTIVE PATH MATRIX OVERRIDE
                    </div>
                    
                    {/* Responsive customized SVG Curve Line */}
                    <div className="w-full h-40 relative">
                      <svg className="w-full h-full" viewBox="0 0 500 150" fill="none" preserveAspectRatio="none">
                        {/* Shimmer Area background fill */}
                        <path d="M 0,150 L 0,120 Q 80,40 200,80 T 400,30 L 500,70 L 500,150 Z" className="fill-cyan-500/5 dark:fill-cyan-500/10" />
                        
                        {/* Main Vector path line */}
                        <motion.path
                          d="M 0,120 Q 80,40 200,80 T 400,30 L 500,70"
                          stroke="url(#gradientCurve)"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 2, ease: 'easeOut' }}
                        />

                        {/* Sparkle node anchors along the path */}
                        <circle cx="200" cy="80" r="4.5" className="fill-white stroke-cyan-500 stroke-2" />
                        <circle cx="400" cy="30" r="4.5" className="fill-white stroke-indigo-500 stroke-2" />

                        {/* Gradients declarations */}
                        <defs>
                          <linearGradient id="gradientCurve" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#22d3ee" />
                            <stop offset="50%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#a855f7" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    <div className="flex justify-between text-[10px] font-mono mt-4 text-gray-400 uppercase">
                      <span>Inference T1</span>
                      <span>Synthesis T2</span>
                      <span>Local Deployment Gate</span>
                    </div>
                  </div>

                </motion.div>
              )}

              {activeTab === 'telemetry' && (
                <motion.div
                  key="telemetry"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Left Content */}
                  <div className="lg:col-span-4 space-y-6">
                    <div className="space-y-2">
                      <p className="text-[10px] font-mono text-emerald-500 tracking-widest uppercase font-bold">EDGE NETWORK METRIC</p>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Active Latency Sweep</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-normal">
                        Telemetry analysis compiling millions of system requests down to single-digit responses. High-velocity cache replication stabilizes execution times.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-gray-50 dark:bg-black/30 border border-gray-200/50 dark:border-white/5 grid grid-cols-2 gap-4">
                      <div className="text-left">
                        <span className="text-[10px] uppercase text-gray-400 font-mono">CPU Core:</span>
                        <p className="text-lg font-extrabold text-indigo-500 dark:text-indigo-400 font-mono">31.4% avg</p>
                      </div>
                      <div className="text-left">
                        <span className="text-[10px] uppercase text-gray-400 font-mono">Network Slices:</span>
                        <p className="text-lg font-extrabold text-cyan-400 font-mono">148 nodes</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Layout with responsive bar charts */}
                  <div className="lg:col-span-8 p-6 bg-gray-50/50 dark:bg-[#050508]/50 border border-gray-200/50 dark:border-white/5 rounded-2xl relative min-h-[220px] flex flex-col justify-end">
                    <div className="absolute top-4 left-4 z-10 text-[9px] font-mono text-gray-400 uppercase tracking-widest">
                      SYSTEM BURST RATE HISTORY
                    </div>

                    {/* Column Bars */}
                    <div className="w-full flex justify-between items-end gap-3 h-40 px-4">
                      {[65, 45, 80, 50, 95, 30, 85, 40, 75, 55].map((val, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-1.5">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${val}%` }}
                            transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.05 }}
                            className="w-full rounded-sm bg-gradient-to-t from-emerald-500/40 to-cyan-500/80 hover:to-indigo-500 transition-colors"
                          />
                          <span className="text-[8px] font-mono text-gray-400">P{idx+1}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              )}

              {activeTab === 'security' && (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Left Content */}
                  <div className="lg:col-span-4 space-y-6">
                    <div className="space-y-2">
                      <p className="text-[10px] font-mono text-purple-500 tracking-widest uppercase font-bold">INTEGRATED BLOCK VERDICT</p>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Active Guardrails</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-normal">
                        Advanced intrusion tracking layer filtering memory buffer injection vectors automatically before queries are finalized by GPU architectures.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-gray-50 dark:bg-black/30 border border-gray-200/50 dark:border-white/5 space-y-3 font-mono text-xs">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500">Threat Model Match:</span>
                        <span className="text-emerald-400 font-bold">0.00% anomaly</span>
                      </div>
                      <div className="flex justify-between items-center text-red-500">
                        <span>SUSPECT_INJECTS:</span>
                        <div className="flex items-center gap-1.5 font-bold">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>1 BLOCK</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Security Visual Block */}
                  <div className="lg:col-span-8 p-10 bg-gray-50/50 dark:bg-[#050508]/50 border border-gray-200/50 dark:border-white/5 rounded-2xl flex items-center justify-center relative min-h-[220px]">
                    <div className="absolute top-4 left-4 text-[9px] font-mono text-gray-400 uppercase tracking-widest">
                      POST-QUANTUM GUARD ENGAGEMENT MAP
                    </div>

                    <div className="flex flex-col items-center space-y-4">
                      <div className="relative flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: [360, 0] }}
                          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                          className="w-24 h-24 rounded-full border border-2 border-dashed border-indigo-500/20 flex items-center justify-center"
                        />
                        <Shield className="w-8 h-8 text-indigo-500 dark:text-cyan-400 absolute" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-widest">SENTINEL-KEY INTEGRITY SECURE</p>
                        <p className="text-[10px] font-mono text-gray-500">Algorithm: Kyber-1024 Symmetric Vector Matrix</p>
                      </div>
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

            {/* Live Terminal outputs feed footer for all tabs */}
            <div className="mt-10 p-4 bg-gray-950 rounded-2xl border border-white/5 text-left font-mono text-[10px] tracking-wide text-gray-400 space-y-2 relative overflow-hidden">
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-cyan-400" />
              <div className="flex justify-between text-[9px] font-sans font-bold text-gray-500 pb-2 border-b border-white/5 uppercase">
                <span>SYSTEM EVENTS INTELLIGENCE LOGGER</span>
                <span className="text-cyan-400 animate-pulse font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> LIVE_SYNC
                </span>
              </div>
              
              <div className="space-y-1">
                {getLogs().map((log, idx) => (
                  <p key={idx} className="hover:text-white transition-colors">
                    <span className="text-gray-600">[{log.time}]</span>{' '}
                    <span className="text-[#6366f1]">&gt;</span> {log.msg}
                  </p>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
