import { motion } from 'motion/react';

export default function GlowBg() {
  return (
    <div id="glow-ambient-bg" className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Sleek radial dot grid overlay from the Sleek Interface design */}
      <div 
        id="cyber-grid"
        className="absolute inset-0 opacity-[0.15] dark:opacity-[0.3] transition-opacity duration-500"
        style={{
          backgroundImage: 'radial-gradient(circle at 1.5px 1.5px, var(--color-gray-500, #888) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Radial overlay to blend edges nicely */}
      <div 
        id="radial-mask"
        className="absolute inset-0 bg-radial from-transparent via-white/50 to-white dark:via-black/50 dark:to-[#020204] transition-colors duration-500" 
      />

      {/* Aurora Glow Orb 1 - Blue (from the Sleek theme) */}
      <motion.div
        animate={{
          x: [0, 40, -40, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-blue-600/10 dark:bg-blue-600/20 blur-[100px] md:blur-[130px] -top-12 -left-12 md:-top-24 md:-left-24"
      />

      {/* Aurora Glow Orb 2 - Violet (from the Sleek theme) */}
      <motion.div
        animate={{
          x: [0, -40, 60, 0],
          y: [0, 60, -40, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-[400px] md:w-[650px] h-[400px] md:h-[650px] rounded-full bg-violet-600/10 dark:bg-violet-600/20 blur-[100px] md:blur-[140px] bottom-[10%] -right-12 md:bottom-[15%] md:-right-24"
      />

      {/* Aurora Glow Orb 3 - Soft additional accent */}
      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, 40, 50, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-[300px] h-[300px] rounded-full bg-cyan-500/5 dark:bg-indigo-500/5 blur-[90px] bottom-10 left-1/4"
      />

      {/* Futuristic grain texture layer */}
      <div 
        id="grain-texture"
        className="absolute inset-0 opacity-[0.012] dark:opacity-[0.02] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"
        }}
      />
    </div>
  );
}
