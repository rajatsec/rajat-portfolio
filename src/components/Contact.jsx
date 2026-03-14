import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 grid-bg">
      <div className="max-w-4xl mx-auto glass p-8 md:p-16 rounded-3xl text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight font-outfit">
            Ready to Get More <br /> <span className="text-gradient-accent">Customers?</span>
          </h2>
          <p className="text-slate-400 mb-12 text-lg font-light">
            Stop losing leads to outdated websites. Let's build a modern, high-conversion site for your business today.
          </p>

          <form action="https://formspree.io/f/mvzblzgk" method="POST" className="max-w-xl mx-auto space-y-4 mb-12">
            <input type="text" name="_gotcha" style={{display: 'none'}} />
            <div className="grid md:grid-cols-2 gap-4">
              <input 
                type="text" 
                name="business" 
                required 
                placeholder="Business Name" 
                className="w-full bg-brand-black/50 border border-white/10 rounded-lg px-6 py-4 text-sm text-white focus:border-brand-accent outline-none transition-all placeholder:text-slate-600"
              />
              <input 
                type="text" 
                name="contact" 
                required 
                placeholder="Email or Phone" 
                className="w-full bg-brand-black/50 border border-white/10 rounded-lg px-6 py-4 text-sm text-white focus:border-brand-accent outline-none transition-all placeholder:text-slate-600"
              />
            </div>
            <textarea 
              name="message" 
              rows="4" 
              required 
              placeholder="Tell me about your project..." 
              className="w-full bg-brand-black/50 border border-white/10 rounded-lg px-6 py-4 text-sm text-white focus:border-brand-accent outline-none transition-all placeholder:text-slate-600 resize-none"
            ></textarea>
            <button 
              type="submit" 
              className="w-full bg-brand-accent text-white py-4 rounded-lg font-bold uppercase text-xs tracking-widest hover:bg-blue-600 transition-all shadow-lg hover:shadow-brand-accent/20"
            >
              Start Project
            </button>
          </form>

          <div className="flex justify-center gap-8">
            <a href="hello@yourdomain.com" className="text-slate-500 hover:text-white transition-colors" aria-label="Email">
              <Mail size={24} />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/rajatsec" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="GitHub">
              <Github size={24} />
            </a>
          </div>
          
          <p className="mt-8 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
            Limited slots available for this month
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
