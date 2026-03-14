import React from 'react';
import { motion } from 'framer-motion';

const CaseStudy = () => {
  const steps = [
    {
      step: '01',
      title: 'Discovery Call',
      description: 'We discuss your business goals, target customers, and the specific problems your current website is facing.'
    },
    {
      step: '02',
      title: 'Design & Build',
      description: 'I build a fast, mobile-first website focused on lead generation, keeping you updated every step of the way.'
    },
    {
      step: '03',
      title: 'Launch & Growth',
      description: 'We go live! I set up basic SEO and provide support to ensure your site starts bringing in customers.'
    }
  ];

  return (
    <section id="process" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-xs font-bold text-brand-accent uppercase tracking-[0.3em] mb-4">Process</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-outfit">
            Your Journey to a Better Website
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="relative p-8 border border-white/5 rounded-2xl hover:bg-white/5 transition-colors group"
            >
              <div className="text-6xl font-black text-white/5 absolute -top-6 -left-4 group-hover:text-brand-accent/10 transition-colors">
                {item.step}
              </div>
              <h4 className="text-xl font-bold text-white mb-4 font-outfit relative z-10">{item.title}</h4>
              <p className="text-sm text-slate-400 leading-relaxed relative z-10">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
