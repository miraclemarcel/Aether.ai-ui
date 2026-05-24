import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS_LIST } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 relative z-10 border-b border-gray-100 dark:border-white/5 scroll-mt-20">
      
      {/* Dynamic background lights */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase mb-3">GLOBAL VALIDATION</p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
            Trusted by the Architects of Scale
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg leading-relaxed font-normal">
            See how forward-driven companies and engineering leads leverage Aether AI mesh layouts to structure their next-generation digital platforms.
          </p>
        </div>

        {/* Testimonials Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {TESTIMONIALS_LIST.map((testimonial, i) => {
            // High-end letter-avatar with responsive styling based on index
            const avatarColor = i % 3 === 0 
              ? 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white' 
              : i % 3 === 1 
                ? 'bg-gradient-to-tr from-purple-500 to-indigo-600 text-white' 
                : 'bg-gradient-to-tr from-pink-500 to-rose-600 text-white';

            return (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-3xl border border-gray-200/60 dark:border-white/10 bg-white/40 dark:bg-black/30 backdrop-blur-xl p-8 lg:p-10 text-left hover:border-indigo-500/20 dark:hover:border-cyan-500/20 transition-all duration-300 hover:shadow-2xl"
              >
                {/* Decorative Quote Icon tag */}
                <Quote className="w-8 h-8 text-gray-200 dark:text-white/5 group-hover:text-cyan-500/10 transition-colors absolute top-6 right-6" />

                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed mb-8 italic">
                  "{testimonial.content}"
                </p>

                {/* Profile row */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-100 dark:border-white/5">
                  <div className={`w-11 h-11 rounded-full ${avatarColor} flex items-center justify-center font-mono text-xs font-bold font-semibold shrink-0 shadow-md`}>
                    {testimonial.name.slice(0, 2).toUpperCase()}
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">{testimonial.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">{testimonial.role} at <span className="text-indigo-500 dark:text-cyan-400">{testimonial.company}</span></p>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
