import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import Reveal from './Reveal';

const VisionMission: React.FC = () => {
  const { visionMission } = content;

  return (
    <section id="vision-mission" className="py-24 md:py-36 bg-nbc-navy text-white relative overflow-hidden">
      {/* Abstract Shapes - Quieter */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-nbc-gold/5 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 opacity-10"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Vision */}
          <div className="flex flex-col items-start border-b md:border-b-0 md:border-r border-white/5 pb-12 md:pb-0 md:pr-12">
             {/* Standardized Subheader */}
             <div className="flex items-center gap-4 mb-6">
                <span className="w-10 h-px bg-nbc-gold"></span>
                <span className="text-nbc-gold font-bold text-xs tracking-[0.2em] uppercase">{visionMission.vision.label}</span>
             </div>
            <h2 className="text-3xl md:text-4xl text-white font-medium leading-relaxed tracking-tight">
              "{visionMission.vision.text}"
            </h2>
          </div>

          {/* Mission */}
          <div className="flex flex-col items-start lg:pl-10 justify-center">
             {/* Standardized Subheader */}
             <div className="flex items-center gap-4 mb-6">
                <span className="w-10 h-px bg-nbc-gold"></span>
                <span className="text-nbc-gold font-bold text-xs tracking-[0.2em] uppercase">{visionMission.mission.label}</span>
            </div>
            <p className="text-nbc-steel/90 text-lg md:text-xl leading-relaxed font-normal mb-8 text-opacity-90">
              {visionMission.mission.text}
            </p>
            
            <Link to="/about" className="inline-flex items-center text-white font-bold text-xs tracking-[0.15em] uppercase hover:text-nbc-gold transition-colors border-b border-white/10 pb-1 hover:border-nbc-gold/50">
                {visionMission.ctaText} <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

        </Reveal>
      </div>
    </section>
  );
};

export default VisionMission;