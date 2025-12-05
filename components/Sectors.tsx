import React from 'react';
import { Cpu, Leaf, Plane, Factory, Ship, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import Reveal from './Reveal';

interface SectorProps {
  icon: React.ReactNode;
  title: string;
}

const SectorCard: React.FC<SectorProps> = ({ icon, title }) => (
  <Link to="/portfolio" className="group bg-white p-8 hover:bg-nbc-navy transition-all duration-500 flex flex-col h-full shadow-sm hover:shadow-md border border-transparent rounded-sm hover:-translate-y-1 block">
    <div className="mb-6 text-nbc-navy/80 group-hover:text-nbc-gold transition-colors duration-500">
      {React.cloneElement(icon as React.ReactElement<any>, { strokeWidth: 1.25, className: "w-8 h-8" })}
    </div>
    <h3 className="text-lg font-medium text-nbc-navy group-hover:text-white mb-6 leading-snug transition-colors duration-500">{title}</h3>
    <div className="mt-auto flex items-center justify-between">
      <span className="w-8 h-px bg-nbc-steel/20 group-hover:bg-nbc-gold/50 transition-all duration-500"></span>
      <ArrowRight className="w-4 h-4 text-transparent group-hover:text-nbc-gold -translate-x-4 group-hover:translate-x-0 transition-all duration-500" />
    </div>
  </Link>
);

const Sectors: React.FC = () => {
  const { sectors } = content;
  
  const icons = [
    <Cpu />,
    <Leaf />,
    <Plane />,
    <Factory />,
    <Ship />,
  ];

  return (
    <section id="sectors" className="py-24 md:py-36 bg-nbc-offwhite">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-nbc-navy/5 pb-8">
          <div className="max-w-3xl">
            {/* Standardized Subheader */}
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 bg-nbc-gold"></span>
              <span className="text-nbc-gold font-bold tracking-[0.2em] text-xs uppercase">
                {sectors.subLabel}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy tracking-tight">{sectors.headline}</h2>
          </div>
          <Link to="/portfolio" className="hidden md:flex items-center text-nbc-navy/80 font-bold text-xs hover:text-nbc-gold transition-colors mt-6 md:mt-0 tracking-[0.15em] uppercase border-b border-transparent hover:border-nbc-gold pb-0.5">
            {sectors.viewAllText} <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Reveal>

        {/* Floating Grid */}
        <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" delay={0.1}>
           {sectors.items.map((sector, index) => (
            <SectorCard key={index} icon={icons[index]} title={sector.title} />
          ))}
          
          {/* CTA Card */}
          <div className="bg-nbc-navy p-8 flex flex-col justify-center items-start h-full text-white relative overflow-hidden group shadow-sm rounded-sm">
             <div className="absolute top-0 right-0 w-32 h-32 bg-nbc-gold/5 rounded-full blur-3xl translate-x-10 -translate-y-10 group-hover:bg-nbc-gold/10 transition-all duration-700"></div>
            <h3 className="text-xl font-medium mb-6 relative z-10">{sectors.ctaCard.title}</h3>
            <p className="text-nbc-steel/70 mb-8 text-sm leading-relaxed relative z-10">{sectors.ctaCard.text}</p>
            <Link to="/portfolio" className="flex items-center text-xs font-bold tracking-[0.15em] uppercase text-nbc-gold hover:text-white transition-colors relative z-10">
              {sectors.ctaCard.buttonText} <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </Reveal>
        
        <div className="mt-10 md:hidden text-center">
          <Link to="/portfolio" className="inline-flex items-center text-nbc-navy font-bold text-xs tracking-[0.15em] uppercase hover:text-nbc-gold transition-colors border-b border-transparent hover:border-nbc-gold pb-0.5">
            {sectors.viewAllText} <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Sectors;