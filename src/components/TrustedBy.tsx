import { motion } from 'motion/react';
import { CLIENT_LOGOS } from '../data';
import { Cpu, Eye, Shield, Zap, Cloud, Activity } from 'lucide-react';

export default function TrustedBy() {
  // Map logo types to appropriate icons
  const getIcon = (type: string) => {
    switch (type) {
      case 'tech': return <Cpu className="w-5 h-5 text-indigo-500" />;
      case 'cloud': return <Cloud className="w-5 h-5 text-cyan-400" />;
      case 'shield': return <Shield className="w-5 h-5 text-emerald-500" />;
      case 'quantum': return <Zap className="w-5 h-5 text-purple-500" />;
      default: return <Activity className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <section className="py-12 border-y border-gray-100 dark:border-white/5 bg-gray-50/20 dark:bg-black/10 overflow-hidden relative z-10 select-none">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-xs font-semibold tracking-widest text-gray-500 dark:text-gray-400 uppercase">
          ORCHESTRATING INFERENCE LOADS FOR THE WORLD'S MOST DEMANDING TEAMS
        </p>
      </div>

      {/* Infinite Horizontal Loop Marquee */}
      <div className="relative w-full overflow-hidden flex whitespace-nowrap">
        {/* Left and right gradient masks for smooth fade edge */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-white dark:from-[#030303] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-white dark:from-[#030303] to-transparent z-10 pointer-events-none" />

        {/* First running set */}
        <div className="flex gap-16 md:gap-28 animate-[marquee_35s_linear_infinite] px-8 py-3 shrink-0">
          {CLIENT_LOGOS.map((logo) => (
            <div
              key={`${logo.id}-set1`}
              className="flex items-center gap-2.5 opacity-60 dark:opacity-40 hover:opacity-100 dark:hover:opacity-80 transition-opacity duration-300"
            >
              {getIcon(logo.logoType)}
              <span className="font-mono text-sm tracking-widest text-gray-800 dark:text-white font-bold">{logo.name.toUpperCase()}</span>
            </div>
          ))}
        </div>

        {/* Duplicate running set for seamless loop */}
        <div className="flex gap-16 md:gap-28 animate-[marquee_35s_linear_infinite] px-8 py-3 shrink-0" aria-hidden="true">
          {CLIENT_LOGOS.map((logo) => (
            <div
              key={`${logo.id}-set2`}
              className="flex items-center gap-2.5 opacity-60 dark:opacity-40 hover:opacity-100 dark:hover:opacity-80 transition-opacity duration-300"
            >
              {getIcon(logo.logoType)}
              <span className="font-mono text-sm tracking-widest text-gray-800 dark:text-white font-bold">{logo.name.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Keyframe injected for seamless marquee loops */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
