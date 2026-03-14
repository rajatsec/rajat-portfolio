import React from 'react';

const Trust = () => {
  const metrics = [
    { value: '98+', label: 'Lighthouse Score' },
    { value: '< 1.5s', label: 'Avg. Load Time' },
    { value: '100%', label: 'Mobile Responsive' },
    { value: 'SEO', label: 'Ready Structure' },
  ];

  return (
    <section className="py-12 border-y border-white/5 bg-brand-gray/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {metrics.map((metric, index) => (
            <div key={index} className="group">
              <div className="text-3xl font-bold text-white mb-1 font-outfit group-hover:text-brand-accent transition-colors">
                {metric.value}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-300 transition-colors">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trust;
