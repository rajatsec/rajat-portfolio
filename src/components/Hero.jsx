import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 grid-bg overflow-hidden">
      <div className="absolute inset-0 bg-brand-black/90 pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded-full mb-8">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Available for New Projects</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tighter leading-tight font-outfit">
            I Build <span className="text-gradient-accent">High-Conversion</span> <br />
            Websites for Local Businesses
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Stop losing customers to slow, outdated websites. I build modern, mobile-first sites for <span className="text-white font-medium">gyms, real estate agents</span>, and <span className="text-white font-medium">coaching institutes</span> that actually generate leads.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <a href="#projects" className="bg-brand-accent text-white px-8 py-4 rounded-lg font-bold uppercase text-xs tracking-widest hover:bg-blue-600 transition-all shadow-lg hover:shadow-brand-accent/25 flex items-center justify-center gap-2 group">
              View Projects <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="glass text-white px-8 py-4 rounded-lg font-bold uppercase text-xs tracking-widest hover:bg-white/10 transition-all flex items-center justify-center">
              Get Free Website Audit
            </a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-slate-500 text-xs font-bold uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-green-500" /> Fast Loading
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-green-500" /> Mobile First
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-green-500" /> SEO Optimized
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
