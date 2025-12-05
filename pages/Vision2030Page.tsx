import React, { useEffect } from 'react';
import { ArrowRight, Target, BarChart2, Globe, Users, Building, Leaf, Shield, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import Reveal from '../components/Reveal';

const Vision2030Page: React.FC = () => {
  const { vision2030Page } = content;

  if (!vision2030Page) {
    return <div className="min-h-screen flex items-center justify-center bg-white"><div className="w-8 h-8 border-4 border-nbc-navy border-t-nbc-gold rounded-full animate-spin"></div></div>;
  }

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
             src="https://picsum.photos/1920/1080?image=1060"
             alt="Vision 2030"
             className="absolute right-0 top-0 w-full h-full object-cover opacity-[0.1] animate-fade-in"
           />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-20">
           <Reveal className="max-w-4xl">
             <div className="flex items-center gap-4 mb-6 md:mb-8">
                <span className="h-px w-10 bg-nbc-gold" />
                <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                  Vision 2030
                </span>
             </div>
             <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-[1.2] mb-6 md:mb-8 tracking-tight">
               {vision2030Page.hero.headline}
             </h1>
             <p className="text-lg md:text-xl text-nbc-steel mb-8 md:mb-10 leading-relaxed max-w-2xl border-l border-nbc-gold/30 pl-6">
               {vision2030Page.hero.subheadline}
             </p>
             <Link
              to="/partnerships"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 bg-nbc-gold text-white text-xs font-bold tracking-[0.15em] uppercase rounded-sm shadow-sm hover:shadow-lg hover:bg-white hover:text-nbc-navy transition-all duration-300 transform hover:-translate-y-0.5"
            >
              {vision2030Page.hero.cta}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
           </Reveal>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-nbc-gold/20 via-transparent to-transparent" />
      </section>

      {/* SECTION 2: ALIGNMENT */}
      <section className="py-24 md:py-36 bg-white">
        <div className="container mx-auto px-6 md:px-12">
           <Reveal className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                 <span className="h-px w-10 bg-nbc-gold" />
                 <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                   National Impact
                 </span>
                 <span className="h-px w-10 bg-nbc-gold" />
              </div>
              <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy mb-8">{vision2030Page.alignment.header}</h2>
              <p className="text-nbc-navy/80 text-lg leading-relaxed max-w-3xl mx-auto">
                 {vision2030Page.alignment.paragraph}
              </p>
           </Reveal>
        </div>
      </section>

      {/* SECTION 3: STRATEGIC PILLARS */}
      <section className="py-24 md:py-36 bg-nbc-offwhite">
         <div className="container mx-auto px-6 md:px-12">
            <Reveal className="mb-16">
               <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy text-center">{vision2030Page.pillars.header}</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {vision2030Page.pillars.items.map((item, idx) => {
                  const icons = [BarChart2, Globe, Leaf, Users, Building];
                  const Icon = icons[idx] || Target;
                  return (
                    <Reveal key={idx} delay={idx * 0.1} className="bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-all duration-300 border-t-4 border-nbc-gold">
                       <div className="mb-6 text-nbc-navy"><Icon className="w-8 h-8" strokeWidth={1.5} /></div>
                       <h3 className="text-lg font-bold text-nbc-navy mb-3">{item.title}</h3>
                       <p className="text-nbc-navy/70 text-sm leading-relaxed">{item.text}</p>
                    </Reveal>
                  );
               })}
            </div>
         </div>
      </section>

      {/* SECTION 4: ESG COMMITMENT */}
      <section className="py-24 md:py-36 bg-nbc-navy text-white relative overflow-hidden">
         <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 opacity-10"></div>
         <div className="container mx-auto px-6 md:px-12 relative z-10">
            <Reveal className="flex flex-col lg:flex-row gap-16 items-center">
               <div className="w-full lg:w-1/2">
                  <div className="flex items-center gap-4 mb-6">
                     <span className="h-px w-10 bg-nbc-gold" />
                     <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">Responsibility</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-medium mb-8">{vision2030Page.esg.header}</h2>
                  <p className="text-nbc-steel/90 text-lg leading-relaxed">{vision2030Page.esg.paragraph}</p>
               </div>
               <div className="w-full lg:w-1/2 grid grid-cols-2 gap-6">
                  <div className="bg-white/10 p-6 rounded-sm text-center">
                     <Leaf className="w-8 h-8 text-nbc-gold mx-auto mb-4" />
                     <span className="text-sm font-bold tracking-wide uppercase">Environmental</span>
                  </div>
                  <div className="bg-white/10 p-6 rounded-sm text-center">
                     <Users className="w-8 h-8 text-nbc-gold mx-auto mb-4" />
                     <span className="text-sm font-bold tracking-wide uppercase">Social</span>
                  </div>
                  <div className="bg-white/10 p-6 rounded-sm text-center col-span-2">
                     <Shield className="w-8 h-8 text-nbc-gold mx-auto mb-4" />
                     <span className="text-sm font-bold tracking-wide uppercase">Governance</span>
                  </div>
               </div>
            </Reveal>
         </div>
      </section>

      {/* SECTION 5: WHY THIS MATTERS */}
      <section className="py-24 md:py-36 bg-white">
         <div className="container mx-auto px-6 md:px-12">
             <Reveal className="mb-16 text-center">
                <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy">{vision2030Page.whyMatters.header}</h2>
             </Reveal>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {vision2030Page.whyMatters.items.map((item, idx) => (
                   <Reveal key={idx} delay={idx * 0.1} className="flex gap-6">
                      <div className="w-12 h-12 bg-nbc-offwhite rounded-full flex items-center justify-center text-nbc-gold flex-shrink-0 font-bold text-lg">{idx + 1}</div>
                      <div>
                         <h3 className="text-xl font-bold text-nbc-navy mb-2">{item.title}</h3>
                         <p className="text-nbc-navy/70 leading-relaxed">{item.text}</p>
                      </div>
                   </Reveal>
                ))}
             </div>
         </div>
      </section>

      {/* SECTION 6: CLOSING STATEMENT */}
      <section className="py-24 md:py-36 bg-nbc-beige">
         <div className="container mx-auto px-6 md:px-12">
            <Reveal className="max-w-4xl mx-auto text-center bg-white p-12 md:p-20 shadow-sm rounded-sm border-l-4 border-nbc-gold">
               <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy mb-8">{vision2030Page.closing.header}</h2>
               <p className="text-nbc-navy/80 text-lg leading-relaxed mb-12">{vision2030Page.closing.paragraph}</p>
               <Link to="/partnerships" className="inline-flex items-center justify-center px-9 py-4 bg-nbc-navy text-white text-xs font-bold tracking-[0.15em] uppercase rounded-sm shadow-sm hover:bg-nbc-gold transition-all duration-300 transform hover:-translate-y-0.5">
                  {vision2030Page.closing.cta} <ArrowRight className="w-4 h-4 ml-2" />
               </Link>
            </Reveal>
         </div>
      </section>
    </div>
  );
};

export default Vision2030Page;