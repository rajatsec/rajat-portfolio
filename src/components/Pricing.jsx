import React from 'react';
import { motion } from 'framer-motion';
import { Check, Shield, Zap, Star } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '₹14,999',
      description: 'Perfect for small businesses starting their digital journey.',
      icon: <Zap className="text-blue-500" size={24} />,
      features: [
        'Single Page Landing Page',
        'Mobile Responsive Design',
        'WhatsApp Integration',
        'Google My Business Setup',
        'Basic SEO Optimization',
        '1 Year Free Hosting',
      ],
      cta: 'Choose Starter',
      highlight: false,
    },
    {
      name: 'Professional',
      price: '₹29,999',
      description: 'Ideal for established businesses looking for a complete solution.',
      icon: <Star className="text-brand-accent" size={24} />,
      features: [
        'Up to 5 Pages Website',
        'Custom Premium Design',
        'CMS (Manage your content)',
        'Speed Optimization (< 2s)',
        'Contact Form with Email',
        'Advanced SEO Package',
        'Free Domain & SSL',
      ],
      cta: 'Choose Professional',
      highlight: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Bespoke web applications and e-commerce platforms.',
      icon: <Shield className="text-purple-500" size={24} />,
      features: [
        'Custom Web Applications',
        'E-commerce Integration',
        'Payment Gateway Setup',
        'Third-party API Integration',
        'Priority Technical Support',
        'Scalable Infrastructure',
        'Monthly Maintenance',
      ],
      cta: 'Contact for Quote',
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6 relative bg-brand-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold text-brand-accent uppercase tracking-[0.3em] mb-4">Pricing</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-outfit">
            Transparent Plans for <br /> Every Business Need
          </h3>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Investing in a professional website is investing in your business growth. 
            Choose the plan that fits your current goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`glass-card p-8 rounded-2xl relative flex flex-col ${
                plan.highlight ? 'border-brand-accent/50 scale-105 z-10' : 'border-white/5'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-4">
                  {plan.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-2 font-outfit">{plan.name}</h4>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-3xl font-bold text-white tracking-tighter">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-slate-500 text-sm">/one-time</span>}
                </div>
                <p className="text-sm text-slate-400">{plan.description}</p>
              </div>

              <div className="flex-grow">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                      <Check className="text-brand-accent shrink-0 mt-0.5" size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`w-full py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all text-center ${
                  plan.highlight
                    ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/20 hover:bg-blue-600'
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center text-slate-500 text-sm italic">
          * All plans include 24/7 technical support and regular security updates.
        </div>
      </div>
    </section>
  );
};

export default Pricing;
