import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Smartphone, Gauge, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Layout size={24} />,
      title: 'Business Websites',
      description: 'Professional multi-page websites for established businesses like clinics & institutes.',
      color: 'bg-blue-500',
    },
    {
      icon: <Smartphone size={24} />,
      title: 'Landing Pages',
      description: 'High-converting one-pagers designed to turn visitors into WhatsApp leads.',
      color: 'bg-green-500',
    },
    {
      icon: <Gauge size={24} />,
      title: 'Speed Optimization',
      description: 'Making your site load in under 1.5 seconds to stop customers from leaving.',
      color: 'bg-purple-500',
    },
    {
      icon: <Shield size={24} />,
      title: 'Security & SEO',
      description: 'Website hardening and local SEO to keep you safe and visible on Google.',
      color: 'bg-red-500',
    },
  ];

  return (
    <section id="services" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold text-brand-accent uppercase tracking-[0.3em] mb-4">Services</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-outfit">
            Everything You Need to <br /> Grow Online
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-2xl group"
            >
              <div className={`w-12 h-12 ${service.color}/10 rounded-lg flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <div className={`${service.color.replace('bg-', 'text-')}`}>
                  {service.icon}
                </div>
              </div>
              <h4 className="text-lg font-bold text-white mb-3 font-outfit">{service.title}</h4>
              <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
