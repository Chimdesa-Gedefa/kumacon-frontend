import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const SectionTitle = ({ badge, title, subtitle }) => {
  return (
    <RevealOnScroll>
      <div className="text-center max-w-3xl mx-auto mb-16">
        
        {/* Animated Badge */}
        <div className="inline-block relative group mb-6">
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative px-6 py-2 bg-white dark:bg-slate-900 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-800 shadow-sm">
            <span className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-shimmer">
              {badge}
            </span>
          </div>
        </div>

        {/* Main Title (Serif) */}
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-6 leading-tight">
          {title}
        </h2>

        {/* Separator Line */}
        <div className="h-1.5 w-24 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto rounded-full mb-6"></div>

        {/* Subtitle (Sans-Serif) */}
        <p className="text-slate-600 dark:text-slate-400 text-lg font-light leading-relaxed font-sans">
          {subtitle}
        </p>
      </div>
    </RevealOnScroll>
  );
};

export default SectionTitle;