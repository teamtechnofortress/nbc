import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import Reveal from './Reveal';

const CallToAction: React.FC = () => {
  const { partnerships } = content;

  return (
    <section id="partnerships" className="py-24 md:py-36 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <Reveal className="bg-nbc-navy text-white p-10 md:p-20 text-center max-w-6xl mx-auto rounded-sm relative overflow-hidden shadow-md">
            {/* Background Accent - Quieter */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-nbc-gold/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none opacity-20"></div>
            
            <h2 className="text-3xl md:text-4xl font-medium mb-6 relative z-10 tracking-tight">{partnerships.headline}</h2>
            <p className="text-nbc-steel/80 text-lg md:text-xl max-w-3xl mx-auto mb-10 font-normal relative z-10 leading-relaxed">
                {partnerships.body}
            </p>
            <Link to="/contact" className="inline-flex items-center bg-nbc-gold text-white hover:bg-white hover:text-nbc-navy px-10 py-3 text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 shadow-sm hover:shadow relative z-10 transform hover:-translate-y-0.5 rounded-sm">
                {partnerships.ctaText} <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default CallToAction;