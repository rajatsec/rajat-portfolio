import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-brand-black border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-accent/5 blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-xs font-bold text-brand-accent uppercase tracking-[0.3em] mb-6">The Developer</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-8 tracking-tight font-outfit">
            Why I Build Websites for <br /> Local Businesses
          </h3>
          <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-light">
            <p>
              I’m Rajat, a frontend developer and cybersecurity enthusiast. I noticed that many local businesses were losing customers simply because their websites were slow, broken, or hard to use.
            </p>
            <p>
              I decided to stop building "just websites" and start building <span className="text-white font-medium">growth engines</span>. My goal is to give you an agency-quality online presence without the agency price tag.
            </p>
            <p>
              When I'm not coding, I'm learning about the latest in web security to keep your business safe online.
            </p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="aspect-square bg-brand-gray rounded-2xl overflow-hidden border border-white/10 relative group">
            <div className="absolute inset-0 bg-brand-accent/20 mix-blend-overlay z-10"></div>
            <img 
              src="/assets/image.png" 
              alt="Rajat" 
              className="w-full h-full object-cover object-[center_20%] grayscale group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-accent/10 rounded-full blur-3xl -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
