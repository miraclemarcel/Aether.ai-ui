import React, { useState, ReactNode } from 'react';
import { motion } from 'motion/react';
import { 
  Cpu, Play, Cloud, BarChart3, Bot, GitBranch, 
  Layers, Zap, Database, ShieldAlert, CheckCircle2 
} from 'lucide-react';
import { SERVICES_LIST } from '../data';

export default function Products() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Hardcoded type-safe mapping of Lucide icons to prevent dynamic loader crashes
  const iconMap: Record<string, ReactNode> = {
    Cpu: <Cpu className="w-5 h-5" />,
    Play: <Play className="w-5 h-5" />,
    Cloud: <Cloud className="w-5 h-5 text-cyan-400" />,
    BarChart3: <BarChart3 className="w-5 h-5 text-emerald-400" />,
    Bot: <Bot className="w-5 h-5 text-purple-400" />,
    GitBranch: <GitBranch className="w-5 h-5" />,
    Layers: <Layers className="w-5 h-5 text-indigo-400" />,
    Zap: <Zap className="w-5 h-5 text-amber-400 animate-pulse" />,
    Database: <Database className="w-5 h-5 text-teal-400" />,
    ShieldAlert: <ShieldAlert className="w-5 h-5 text-red-400" />,
  };

  return (
    <section id="infrastructure" className="py-24 px-6 relative z-10 border-b border-gray-100 dark:border-white/5 scroll-mt-20">
      
      {/* Visual glowing aura unique to products */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full w-fit mb-4"
          >
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-widest font-bold text-blue-500 dark:text-blue-400">COGNITIVE LAYER SERVICES</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-gray-900 dark:text-white font-display">
            Comprehensive Suite of AI Core Products
          </h2>
          <p className="text-gray-600 dark:text-white/50 text-base md:text-lg leading-relaxed font-normal">
            Sovereign B2B frameworks built to replace disjointed APIs with singular, multi-threaded intelligence systems.
          </p>
        </div>

        {/* 10 Services Glowing Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {SERVICES_LIST.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative rounded-3xl border border-gray-200/50 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-md p-6 text-left flex flex-col justify-between transition-all duration-300 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:-translate-y-1 hover:shadow-2xl"
            >
              
              {/* Colored hovering blur card backend */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.glowColor} opacity-0 group-hover:opacity-10 rounded-3xl blur-xl transition-opacity duration-300 -z-10`} />

              <div>
                {/* Header Icon Indicator */}
                <div className={`w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center border border-gray-200 dark:border-white/10 ${service.accentColor} mb-5 group-hover:scale-115 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-600 transition-all duration-300`}>
                  {iconMap[service.iconName]}
                </div>

                <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 uppercase tracking-wider mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-display">
                  {service.title}
                </h3>

                <p className="text-xs text-gray-500 dark:text-white/40 leading-relaxed font-normal">
                  {service.description}
                </p>
              </div>

              {/* Action Vector Tag */}
              <div className="mt-6 pt-4 border-t border-gray-200/30 dark:border-white/5 flex justify-between items-center text-[10px] font-mono select-none">
                <span className="text-gray-400">DEPLOY_READY</span>
                <div className="flex items-center gap-1 text-emerald-500">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>SLA_SECURED</span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
