import { motion } from 'motion/react';
import { 
  Cpu, Activity, Shield, CloudLightning, Eye, Shuffle, Lock, Terminal 
} from 'lucide-react';
import { FEATURES_BENTO } from '../data';

export default function BentoFeatures() {
  
  // Custom Visual Indicator Components inside the Bento Boxes
  const renderVisual = (type: string) => {
    switch (type) {
      case 'pulse':
        return (
          <div className="h-32 relative bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden flex items-center justify-center p-4">
            <span className="absolute w-20 h-20 rounded-full bg-violet-500/10 dark:bg-violet-500/5 animate-ping" />
            <div className="flex gap-4 items-center z-10">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center border border-violet-500/20 text-violet-500">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-left">
                <p className="text-[10px] uppercase font-mono text-cyan-500 tracking-wider">AGENT_STATE</p>
                <div className="h-1.5 w-24 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: ['20%', '85%', '45%', '95%', '20%'] }} 
                    transition={{ duration: 10, repeat: Infinity }}
                    className="h-full bg-cyan-400" 
                  />
                </div>
              </div>
            </div>
            {/* Ambient matrix nodes */}
            <div className="absolute right-4 bottom-4 flex gap-1 font-mono text-[9px] text-[#6366f1] opacity-70">
              <span className="animate-pulse">LOAD: 12.8%</span>
            </div>
          </div>
        );
      
      case 'chart':
        return (
          <div className="h-32 relative bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden flex items-end p-2 gap-1.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: ['20%', '90%', '40%', '75%', '30%', '20%'] }}
                transition={{ duration: 2 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 }}
                className="flex-1 rounded-sm bg-gradient-to-t from-cyan-500 to-indigo-500 opacity-60 dark:opacity-40"
              />
            ))}
            <div className="absolute top-2 left-2 text-[8px] font-mono text-cyan-400 uppercase">TELEMETRY STREAM</div>
          </div>
        );

      case 'secure':
        return (
          <div className="h-32 bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden flex items-center justify-center relative">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 rounded-full border border-dashed border-emerald-500/30 dark:border-emerald-500/20 flex items-center justify-center"
              />
              <Lock className="w-5 h-5 text-emerald-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
            </div>
            <div className="absolute bottom-2 left-12 right-12 text-center text-[8px] font-mono text-gray-400 leading-snug">
              SHA256 SHIELD RING ACTIVE
            </div>
          </div>
        );

      case 'radar':
        return (
          <div className="h-32 bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden flex items-center justify-center relative">
            <div className="w-20 h-20 rounded-full border border-indigo-500/10 dark:border-indigo-500/5 relative flex items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-indigo-500/20 animate-ping" />
              <CloudLightning className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="absolute bottom-2 font-mono text-[8px] text-indigo-400">EDGE_TELEMETRY: SEARCHING...</div>
          </div>
        );

      case 'grid':
        return (
          <div className="h-32 bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden p-3 flex flex-col justify-between">
            <div className="grid grid-cols-4 gap-1.5 opacity-60">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-3.5 rounded-sm bg-gray-200 dark:bg-white/5 border border-gray-300 dark:border-white/10 flex items-center justify-center">
                  <span className={`w-1 h-1 rounded-full ${i % 3 === 0 ? 'bg-amber-400 animate-ping' : 'bg-gray-400'}`} />
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-[8px] font-mono text-gray-500">
              <span>SCANING_PORT_742</span>
              <span>BUFFER_OK</span>
            </div>
          </div>
        );

      case 'speed':
        return (
          <div className="h-32 bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden flex items-center justify-between p-4 relative">
            <div className="flex-1 flex gap-2 overflow-hidden items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ x: [-100, 150] }}
                  transition={{ duration: 4, repeat: Infinity, delay: i * 0.8, ease: 'linear' }}
                  className="px-2 py-1.5 bg-gray-200 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-[9px] font-mono text-gray-600 dark:text-cyan-400 shrink-0 select-none whitespace-nowrap flex items-center gap-1"
                >
                  <Terminal className="w-3 h-3 text-cyan-500" />
                  <span>PACKET_{i*24}</span>
                </motion.div>
              ))}
            </div>
            <div className="absolute bottom-2 left-4 text-[8px] font-mono text-cyan-500 bg-cyan-500/10 px-1.5 py-0.5 rounded">
              AUTO CLUSTER COUPLING
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Convert schema size parameter into flexible CSS row spans
  const getColSpan = (size: string, index: number) => {
    if (size === 'large') {
      return index === 5 ? 'lg:col-span-12' : 'lg:col-span-8';
    }
    return 'lg:col-span-4';
  };

  return (
    <section id="features" className="py-24 px-6 relative z-10 border-b border-gray-100 dark:border-white/5 scroll-mt-20">
      
      {/* Dynamic ambient halo background decoration */}
      <div className="absolute top-2/3 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full w-fit mb-4"
          >
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-widest font-bold text-blue-500 dark:text-blue-400">SYSTEM ARCHITECTURE</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 font-display">
            Bento Core Infrastructure
          </h2>
          <p className="text-gray-600 dark:text-white/50 text-base md:text-lg leading-relaxed max-w-2xl">
            Multi-layered physical hardware kernels connected atomically via standard semantic query routes.
          </p>
        </div>

        {/* Bento Grid Space */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {FEATURES_BENTO.map((feature, i) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group flex flex-col justify-between p-6 md:p-8 rounded-3xl border border-gray-200/50 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-md relative overflow-hidden transition-all duration-300 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-2xl ${getColSpan(feature.size, i)}`}
            >
              
              {/* Top gradient highlight lines */}
              <div className="absolute top-0 left-0 w-full h-[2.5px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

              <div className="space-y-6 mb-8 text-left">
                {/* Visual Widget Render block */}
                {renderVisual(feature.visualType)}

                {/* Content Block */}
                <div>
                  <h3 className="text-base font-bold text-gray-800 dark:text-gray-100 uppercase tracking-wider mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-display">
                    {feature.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-500 dark:text-white/40 leading-relaxed max-w-2xl font-normal">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Code tags footer element */}
              <div className="pt-4 border-t border-gray-200/30 dark:border-white/5 flex justify-between items-center text-[9px] font-mono text-gray-400 group-hover:text-cyan-500 transition-colors">
                <span>MODULE_BENTO_0{i+1}</span>
                <span>SECURE_IO</span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
