import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROCESS_TIMELINE } from '../data';
import { HelpCircle, Terminal, Cpu, ArrowRight, Radio } from 'lucide-react';

export default function TimelineProcess() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="process" className="py-24 px-6 relative z-10 border-b border-gray-100 dark:border-white/5 scroll-mt-20">
      
      {/* Local gradient backgrounds */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-widest text-indigo-500 uppercase mb-3">DEPLOYMENT CYCLES</p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
            The Integration Pipeline
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg leading-relaxed">
            Transitioning legacy corporations from cold operational silos onto active real-time global reasoning layers.
          </p>
        </div>

        {/* Steps Horizontal Pipeline Bar (Desktop) & Step Selector */}
        <div className="hidden lg:flex items-center justify-between relative mb-12 px-6">
          {/* Timeline background pipeline bar */}
          <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-[1px] bg-gray-200 dark:bg-white/10 z-0" />
          
          {/* Active timeline tracker path */}
          <motion.div 
            className="absolute left-8 top-1/2 -translate-y-1/2 h-[1px] bg-cyan-400 origin-left z-0" 
            style={{ right: `${100 - (activeStep / 5) * 88}%` }}
            layout
          />

          {PROCESS_TIMELINE.map((step, index) => {
            const isActive = index === activeStep;
            const isCompleted = index < activeStep;
            return (
              <button
                key={step.step}
                onClick={() => setActiveStep(index)}
                className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  isActive 
                    ? 'bg-cyan-500 border-cyan-400 text-white dark:bg-cyan-500 shadow-lg shadow-cyan-500/20 scale-110' 
                    : isCompleted 
                      ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-500 text-indigo-500' 
                      : 'bg-white dark:bg-[#060608] border-gray-300 dark:border-white/10 text-gray-400 group-hover:border-gray-400'
                }`}>
                  <span className="font-mono text-xs font-bold">{step.step}</span>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider mt-2.5 transition-colors ${
                  isActive ? 'text-cyan-500 font-extrabold' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                }`}>
                  {step.title.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Step Display Panel (Desktop layout) */}
        <div className="hidden lg:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-12 gap-8 p-10 rounded-3xl border border-gray-200/80 dark:border-white/10 bg-white/40 dark:bg-black/30 backdrop-blur-xl items-center text-left"
            >
              <div className="col-span-12 lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold font-mono bg-cyan-500/15 text-cyan-500 dark:text-cyan-300 px-3 py-1 rounded-full border border-cyan-500/20">
                    STAGE_{PROCESS_TIMELINE[activeStep].step}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-indigo-400">
                    <Radio className="w-4 h-4 text-indigo-400 animate-pulse" />
                    <span>FEEDBACK_COUPLING_OK</span>
                  </div>
                </div>

                <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                  {PROCESS_TIMELINE[activeStep].title}
                </h3>

                <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl">
                  {PROCESS_TIMELINE[activeStep].description}
                </p>

                <div className="pt-4 border-t border-gray-200/40 dark:border-white/5 flex gap-12 text-xs font-mono">
                  <div>
                    <span className="text-gray-400 uppercase">Core Technology Highlight:</span>
                    <p className="text-gray-800 dark:text-gray-200 font-bold mt-1 text-sm">{PROCESS_TIMELINE[activeStep].techHighlight}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 uppercase">Audit Phase:</span>
                    <p className="text-cyan-400 font-bold mt-1 text-sm">Active continuous verification</p>
                  </div>
                </div>
              </div>

              {/* Right panel terminal log inside Step display */}
              <div className="col-span-12 lg:col-span-5 bg-gray-950 p-5 rounded-2xl border border-white/5 font-mono text-[10px] text-gray-400 space-y-2 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600" />
                <div className="flex justify-between text-[9px] text-[#6366f1] pb-1 border-b border-white/5 uppercase">
                  <span>TERMINAL FEED_STAGE {PROCESS_TIMELINE[activeStep].step}</span>
                  <span className="animate-pulse">ONLINE</span>
                </div>
                <p className="text-indigo-400">&gt; Aether_Deployer checking integration targets...</p>
                <p>&gt; Initializing protocol coupling weights: [0.081, 0.942, 0.380]</p>
                <p className="text-green-400">&gt; Target verification response matched successfully: {PROCESS_TIMELINE[activeStep].techHighlight.slice(0, 8)}...</p>
                <p>&gt; Security handshake complete in 4.1ms</p>
                <p className="text-cyan-400 font-bold">&gt; Process status code: COMPILING_STAGE_{PROCESS_TIMELINE[activeStep].step}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Grid Timeline - Mobile Fallback (Vertically stacked) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:hidden">
          {PROCESS_TIMELINE.map((step, i) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white/40 dark:bg-black/30 backdrop-blur-md text-left space-y-4"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20">
                  STAGE {step.step}
                </span>
                <span className="text-xs font-mono text-gray-500">{step.techHighlight.split(' ')[0]}</span>
              </div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white uppercase tracking-wider">{step.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-normal">{step.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
