import { Server, Shield, Send, Terminal } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-white/70 dark:bg-[#020204]/80 backdrop-blur-md pt-16 pb-12 border-t border-gray-200/50 dark:border-white/5 overflow-hidden">
      
      {/* Decorative gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Core footer columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12 text-left">
          
          {/* Brand/Logo Info Block */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#" className="flex items-center gap-2 group">
              <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-tr from-blue-500 to-violet-500 p-[1.5px]">
                <div className="w-full h-full bg-white dark:bg-[#020204] rounded-[7px] flex items-center justify-center">
                  <Server className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight uppercase italic bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 dark:from-white dark:via-gray-100 dark:to-gray-300 bg-clip-text text-transparent font-display">
                Aether<span className="text-blue-500 font-extrabold">.ai</span>
              </span>
            </a>
            
            <p className="text-xs text-gray-505 dark:text-white/40 leading-relaxed font-normal max-w-sm">
              Architecting the absolute frontier of decentralized machine intelligence, multi-agent compilers, and zero-trust sovereign enterprise backplanes.
            </p>

            <div className="flex items-center gap-2 text-[9px] font-mono text-gray-450 dark:text-white/30">
              <Shield className="w-3.5 h-3.5 text-blue-500" />
              <span>SOC2 TYPE II SECURE CERTIFICATION ACTIVE</span>
            </div>
          </div>

          {/* Column Category: Products */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#6366f1] dark:text-[#a5b4fc]">Products</h4>
            <ul className="space-y-2 text-xs">
              {['Aether Engine', 'Sentinel Shield', 'Skins Compilers', 'Custom Swarms', 'Universal Ingress'].map((link) => (
                <li key={link}>
                  <a href="#infrastructure" className="text-gray-500 hover:text-blue-500 dark:text-white/40 dark:hover:text-blue-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column Category: Solutions */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#6366f1] dark:text-[#a5b4fc]">Solutions</h4>
            <ul className="space-y-2 text-xs">
              {['Financial HFT', 'Sovereign Telemetry', 'Multi-Region Sovereign', 'API Infiltration Guard', 'Bespoke LLM Weights'].map((link) => (
                <li key={link}>
                  <a href="#about" className="text-gray-500 hover:text-blue-500 dark:text-white/40 dark:hover:text-blue-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column Category: Company */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#6366f1] dark:text-[#a5b4fc]">Company</h4>
            <ul className="space-y-2 text-xs">
              {['About Frontier', 'Technical Specs', 'Security Matrix', 'Academic Papers', 'Press Room'].map((link) => (
                <li key={link}>
                  <a href="#about" className="text-gray-500 hover:text-blue-500 dark:text-white/40 dark:hover:text-blue-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column Category: System Status */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#6366f1] dark:text-[#a5b4fc]">Server Ingress</h4>
            <div className="p-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl font-mono text-[9px] text-gray-504 dark:text-white/30 leading-normal space-y-1">
              <p className="text-emerald-505 dark:text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>ONLINE_200_OK</span>
              </p>
              <p>Host: Zurich Core</p>
              <p>Ping: 4.2ms avg</p>
            </div>
          </div>

        </div>

        {/* Lower row footer with copyright */}
        <div className="pt-8 border-t border-gray-200 dark:border-white/10 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-gray-450 dark:text-white/30 gap-4">
          <p>© {currentYear} AETHER AI ENTERPRISE AG. ALL CLOAK OPERATIONS REPLICATED GLOBALLY.</p>
          
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-800 dark:hover:text-white transition-colors">PRIVACY MODEL</a>
            <a href="#" className="hover:text-gray-800 dark:hover:text-white transition-colors">SECURITY TERMS</a>
            <a href="#" className="hover:text-gray-800 dark:hover:text-white transition-colors">ZURICH OFFICE</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
