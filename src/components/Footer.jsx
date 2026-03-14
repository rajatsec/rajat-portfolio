import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-brand-black text-center">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 bg-brand-accent rounded flex items-center justify-center text-white font-bold text-sm">
            R
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">
            Rajat.Dev &middot; Web Design for Local Business
          </p>
          <p className="text-[10px] text-slate-700 font-mono mt-4">
            &copy; {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
