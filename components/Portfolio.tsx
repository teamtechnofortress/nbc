import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import Reveal from './Reveal';

interface PortfolioItemProps {
  category: string;
  companies: string;
  imgUrl: string;
}

const PortfolioItem: React.FC<PortfolioItemProps> = ({ category, companies, imgUrl }) => (
  <Link to="/portfolio" className="group flex flex-col bg-white h-full shadow-sm hover:shadow-md transition-all duration-500 rounded-sm overflow-hidden border border-gray-50 hover:border-gray-100 block">
    <div className="h-60 overflow-hidden relative">
      <div className="absolute inset-0 bg-nbc-navy/10 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
      <img src={imgUrl} alt={category} className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-700 ease-out" />
    </div>
    <div className="p-8 flex flex-col flex-grow">
      <h4 className="text-lg font-medium text-nbc-navy mb-3 group-hover:text-nbc-gold transition-colors duration-300">{category}</h4>
      <p className="text-nbc-navy/60 text-sm font-normal leading-relaxed">{companies}</p>
      
      <div className="mt-auto pt-6 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
        <ArrowRight className="text-nbc-gold w-4 h-4" />
      </div>
    </div>
  </Link>
);

const Portfolio: React.FC = () => {
  const { portfolio } = content;

  return (
    <section id="portfolio" className="py-24 md:py-36 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <Reveal className="text-center max-w-4xl mx-auto mb-20">
          {/* Standardized Subheader - Centered */}
          <div className="flex items-center justify-center gap-4 mb-4">
             <span className="h-px w-10 bg-nbc-gold"></span>
             <span className="text-nbc-gold font-bold tracking-[0.2em] text-xs uppercase">
               {portfolio.subLabel}
             </span>
             <span className="h-px w-10 bg-nbc-gold"></span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy tracking-tight mb-8">{portfolio.headline}</h2>
          <div className="w-12 h-0.5 bg-nbc-gold mx-auto"></div>
        </Reveal>

        <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20" delay={0.1}>
          {portfolio.items.map((item, index) => (
            <PortfolioItem 
              key={index}
              category={item.category}
              companies={item.companies}
              imgUrl={item.imgUrl}
            />
          ))}
        </Reveal>

        {/* Highlight Quote Block */}
        <Reveal className="max-w-5xl mx-auto bg-nbc-offwhite px-10 py-12 md:px-14 md:py-16 rounded-sm relative overflow-hidden" delay={0.2}>
           <div className="absolute top-0 left-0 w-px h-full bg-nbc-gold/70"></div>
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
              <div className="flex-1">
                <p className="text-nbc-navy/80 text-lg md:text-xl font-normal leading-relaxed">
                  {portfolio.quote}
                </p>
              </div>
              <div className="flex-shrink-0">
                <Link to="/portfolio" className="inline-flex items-center justify-center bg-white border border-gray-200 text-nbc-navy hover:bg-nbc-navy hover:text-white hover:border-nbc-navy px-8 py-3 text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 shadow-sm rounded-sm">
                    {portfolio.ctaText} <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
           </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Portfolio;