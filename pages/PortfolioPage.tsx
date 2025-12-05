import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import Reveal from '../components/Reveal';

const PortfolioPage: React.FC = () => {
  const { portfolioPage } = content;

  // Fallback to prevent crash if content is missing
  if (!portfolioPage) {
    return <div className="min-h-screen flex items-center justify-center bg-white"><div className="w-8 h-8 border-4 border-nbc-navy border-t-nbc-gold rounded-full animate-spin"></div></div>;
  }

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[60vh] w-full flex items-center pt-32 pb-20 bg-nbc-navy overflow-hidden">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 w-full bg-gradient-to-r from-nbc-navy via-nbc-navy/95 to-nbc-navy/50 z-10" />
           <img
             src="https://picsum.photos/1920/1080?image=1045"
             alt="Portfolio Background"
             className="absolute right-0 top-0 w-full h-full object-cover opacity-[0.1] animate-fade-in"
           />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-20">
           <Reveal className="max-w-4xl">
             <div className="flex items-center gap-4 mb-6 md:mb-8">
                <span className="h-px w-10 bg-nbc-gold" />
                <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                  Portfolio
                </span>
             </div>
             <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-[1.2] mb-6 md:mb-8 tracking-tight">
               {portfolioPage.hero.headline}
             </h1>
             <p className="text-lg md:text-xl text-nbc-steel mb-8 md:mb-10 leading-relaxed max-w-2xl border-l border-nbc-gold/30 pl-6">
               {portfolioPage.hero.subheadline}
             </p>
             <a
              href="#overview"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 bg-nbc-gold text-white text-xs font-bold tracking-[0.15em] uppercase rounded-sm shadow-sm hover:shadow-lg hover:bg-white hover:text-nbc-navy transition-all duration-300 transform hover:-translate-y-0.5"
            >
              {portfolioPage.hero.cta}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
           </Reveal>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-nbc-gold/20 via-transparent to-transparent" />
      </section>

      {/* SECTION 2: OVERVIEW */}
      <section id="overview" className="py-24 md:py-36 bg-white">
        <div className="container mx-auto px-6 md:px-12">
           <Reveal className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                 <span className="h-px w-10 bg-nbc-gold" />
                 <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                   Overview
                 </span>
                 <span className="h-px w-10 bg-nbc-gold" />
              </div>
              <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy mb-8">{portfolioPage.overview.header}</h2>
              <div className="space-y-6 text-nbc-navy/80 text-lg leading-relaxed mb-10">
                 <p>{portfolioPage.overview.paragraph1}</p>
                 <p>{portfolioPage.overview.paragraph2}</p>
              </div>
              <a href="#companies" className="inline-flex items-center text-nbc-navy font-bold text-xs tracking-[0.15em] border-b border-nbc-navy/20 pb-0.5 hover:border-nbc-gold hover:text-nbc-gold transition-colors duration-300 uppercase">
                 {portfolioPage.overview.cta} <ArrowRight className="w-4 h-4 ml-2" />
              </a>
           </Reveal>
        </div>
      </section>

      {/* SECTIONS 3-7: SECTOR COMPANIES */}
      <div id="companies" className="bg-nbc-offwhite py-12 md:py-20">
         <div className="container mx-auto px-6 md:px-12 space-y-16">
            {portfolioPage.sectors.map((sector, idx) => (
               <Reveal key={idx} className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-gray-100 hover:border-nbc-gold/30 transition-colors duration-300">
                  <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-4">
                     <span className="w-8 h-8 flex items-center justify-center rounded-full bg-nbc-gold/10 text-nbc-gold text-xs font-bold">{idx + 1}</span>
                     <h3 className="text-xl md:text-2xl font-medium text-nbc-navy uppercase tracking-tight">{sector.header}</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                     {sector.companies.map((company, cIdx) => (
                        <div key={cIdx} className="group">
                           <h4 className="text-lg font-bold text-nbc-navy mb-3 group-hover:text-nbc-gold transition-colors">{company.name}</h4>
                           <p className="text-nbc-navy/70 leading-relaxed text-sm">{company.description}</p>
                        </div>
                     ))}
                  </div>
               </Reveal>
            ))}
         </div>
      </div>

      {/* SECTION 8: VISUAL GRID SUMMARY */}
      <section className="py-24 md:py-36 bg-nbc-navy text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-10"></div>
         <div className="container mx-auto px-6 md:px-12 relative z-10">
            <Reveal>
               <div className="flex items-center gap-4 mb-10">
                  <span className="h-px w-10 bg-nbc-gold" />
                  <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                    {portfolioPage.snapshot.header}
                  </span>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  {portfolioPage.snapshot.items.map((item, idx) => (
                     <div key={idx} className="flex items-start gap-4 border-b border-white/5 pb-4 last:border-0 md:last:border-b">
                        <CheckCircle2 className="w-5 h-5 text-nbc-gold flex-shrink-0 mt-0.5" />
                        <div>
                           <span className="font-bold text-white tracking-wide mr-2">{item.name} —</span>
                           <span className="text-nbc-steel/80 font-light">{item.desc}</span>
                        </div>
                     </div>
                  ))}
               </div>
            </Reveal>
         </div>
      </section>

      {/* SECTION 9: UNIFIED CTA */}
      <section className="py-24 md:py-36 bg-white">
         <div className="container mx-auto px-6 md:px-12">
            <Reveal className="bg-nbc-beige p-12 md:p-20 text-center rounded-sm">
               <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy mb-6">{portfolioPage.cta.header}</h2>
               <p className="text-nbc-navy/70 text-lg mb-10">{portfolioPage.cta.subHeader}</p>
               <Link to="/contact" className="inline-flex items-center justify-center px-9 py-4 bg-nbc-navy text-white text-xs font-bold tracking-[0.15em] uppercase rounded-sm shadow-sm hover:bg-nbc-gold transition-all duration-300 transform hover:-translate-y-0.5">
                  {portfolioPage.cta.buttonText} <ArrowRight className="w-4 h-4 ml-2" />
               </Link>
            </Reveal>
         </div>
      </section>
    </div>
  );
};

export default PortfolioPage;