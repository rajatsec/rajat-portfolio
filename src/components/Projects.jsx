import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Fitness & Gym Lead Gen',
      category: 'Lead Generation',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200',
      problem: 'Local gym was losing potential members due to a slow, confusing website with no clear call-to-action.',
      solution: 'Built a high-performance landing page with persistent WhatsApp integration and mobile-first gallery.',
      tech: ['React', 'Tailwind', 'Framer Motion'],
      demoLink: '/demos/gym/',
      codeLink: '#',
      color: 'from-blue-600 to-cyan-500'
    },
    {
      title: 'Coaching Institute Portal',
      category: 'Education',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200',
      problem: 'Parents could not find course details easily, leading to high bounce rates and low enquiries.',
      solution: 'Structured course pages with "Enquire Now" triggers and automated WhatsApp message templates.',
      tech: ['Next.js', 'Tailwind', 'Supabase'],
      demoLink: '/demos/coaching/',
      codeLink: '#',
      color: 'from-purple-600 to-pink-500'
    },
    {
      title: 'Real Estate Listings',
      category: 'Real Estate',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200',
      problem: 'Agent needed a way to showcase properties without paying monthly fees to aggregator platforms.',
      solution: 'Custom property listing site with advanced filtering, map integration, and direct contact forms.',
      tech: ['React', 'Firebase', 'Mapbox'],
      demoLink: '/demos/real-estate/',
      codeLink: '#',
      color: 'from-emerald-600 to-teal-500'
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-brand-gray/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-xs font-bold text-brand-accent uppercase tracking-[0.3em] mb-4">Case Studies</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-outfit">
            Recent Success Stories
          </h3>
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
            >
              <div className={`relative group rounded-2xl overflow-hidden shadow-2xl border border-white/5 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-0 transition-opacity duration-500 z-10`}></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-[300px] md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <span className={`inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-300 mb-6`}>
                  {project.category}
                </span>
                
                <h4 className="text-3xl font-bold text-white mb-6 font-outfit">{project.title}</h4>
                
                <div className="space-y-6 mb-8">
                  <div className="pl-4 border-l-2 border-brand-accent/30">
                    <h5 className="text-slate-200 font-bold text-xs uppercase tracking-wider mb-2">The Problem</h5>
                    <p className="text-slate-400 text-sm leading-relaxed">{project.problem}</p>
                  </div>
                  <div className="pl-4 border-l-2 border-green-500/30">
                    <h5 className="text-slate-200 font-bold text-xs uppercase tracking-wider mb-2">The Solution</h5>
                    <p className="text-slate-400 text-sm leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[10px] font-mono text-slate-500 bg-brand-black px-2 py-1 rounded border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a 
                    href={project.demoLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white text-brand-black px-6 py-3 rounded font-bold uppercase text-[10px] tracking-widest hover:bg-brand-accent hover:text-white transition-all flex items-center gap-2"
                  >
                    Live Demo <ExternalLink size={14} />
                  </a>
                  <a 
                    href={project.codeLink}
                    className="border border-white/10 text-white px-6 py-3 rounded font-bold uppercase text-[10px] tracking-widest hover:bg-white/5 transition-all flex items-center gap-2"
                  >
                    View Code <Github size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
