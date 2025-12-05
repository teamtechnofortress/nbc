import React from 'react';
import { ArrowRight } from 'lucide-react';
import { content } from '../content';
import Reveal from './Reveal';

const Vision2030: React.FC = () => {
  const { vision2030 } = content;

  return (
    <section id="vision2030" className="py-24 md:py-36 bg-nbc-beige overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-20">
        
        {/* Image Section */}
        <Reveal className="w-full lg:w-1/2">
             <div className="relative pl-6 pt-6 md:pl-10 md:pt-10">
                {/* Thin borders */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-nbc-gold z-0"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-nbc-navy/10 z-0 translate-x-4 translate-y-4"></div>
                
                <img 
                    src={vision2030.image} 
                    alt="Saudi Vision 2030" 
                    className="w-full shadow-lg rounded-sm relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
                />
             </div>
        </Reveal>
        
        {/* Text Section */}
        <Reveal className="w-full lg:w-1/2" delay={0.2}>
            {/* Standardized Subheader */}
            <div className="flex items-center gap-4 mb-4">
               <span className="h-px w-10 bg-nbc-gold"></span>
               <span className="text-nbc-gold font-bold tracking-[0.2em] text-xs uppercase">
                 {vision2030.subLabel}
               </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy mb-6 leading-tight tracking-tight">
                {vision2030.headlinePart1} <br/> <span className="text-nbc-steel">{vision2030.headlinePart2}</span>
            </h2>
            <div className="w-12 h-0.5 bg-nbc-gold mb-8"></div>
            <p className="text-nbc-navy/70 text-lg leading-relaxed mb-10 font-normal">
                {vision2030.body}
            </p>
            <a href="#vision2030" className="inline-flex items-center justify-center bg-nbc-navy text-white px-8 py-3 text-xs font-bold tracking-[0.15em] uppercase hover:bg-nbc-gold transition-colors shadow-sm rounded-sm">
                {vision2030.ctaText} <ArrowRight className="w-4 h-4 ml-2" />
            </a>
        </Reveal>
      </div>
    </section>
  );
};

export default Vision2030;