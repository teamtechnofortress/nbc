import React, { useEffect } from 'react';
import { ArrowRight, Check, Handshake, Shield, TrendingUp, Cpu, PieChart, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import Reveal from '../components/Reveal';

const PartnershipsPage: React.FC = () => {
  const { partnershipsPage } = content;

  if (!partnershipsPage) {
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
             src="https://picsum.photos/1920/1080?image=1055"
             alt="Partnerships Background"
             className="absolute right-0 top-0 w-full h-full object-cover opacity-[0.1] animate-fade-in"
           />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-20">
           <Reveal className="max-w-4xl">
             <div className="flex items-center gap-4 mb-6 md:mb-8">
                <span className="h-px w-10 bg-nbc-gold" />
                <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                  Partnerships
                </span>
             </div>
             <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-[1.2] mb-6 md:mb-8 tracking-tight">
               {partnershipsPage.hero.headline}
             </h1>
             <p className="text-lg md:text-xl text-nbc-steel mb-8 md:mb-10 leading-relaxed max-w-2xl border-l border-nbc-gold/30 pl-6">
               {partnershipsPage.hero.subheadline}
             </p>
             <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 bg-nbc-gold text-white text-xs font-bold tracking-[0.15em] uppercase rounded-sm shadow-sm hover:shadow-lg hover:bg-white hover:text-nbc-navy transition-all duration-300 transform hover:-translate-y-0.5"
            >
              {partnershipsPage.hero.cta}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
           </Reveal>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-nbc-gold/20 via-transparent to-transparent" />
      </section>

      {/* SECTION 2: PARTNERSHIP PHILOSOPHY */}
      <section className="py-24 md:py-36 bg-white">
        <div className="container mx-auto px-6 md:px-12">
           <Reveal className="max-w-4xl mx-auto">
              <div className="flex items-center gap-4 mb-6">
                 <span className="h-px w-10 bg-nbc-gold" />
                 <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                   Philosophy
                 </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy mb-8">{partnershipsPage.philosophy.header}</h2>
              <div className="space-y-6 text-nbc-navy/80 text-lg leading-relaxed mb-10 border-l-4 border-nbc-offwhite pl-6 md:pl-10">
                 <p>{partnershipsPage.philosophy.paragraph1}</p>
                 <p>{partnershipsPage.philosophy.paragraph2}</p>
              </div>
           </Reveal>
        </div>
      </section>

      {/* SECTION 3: WHAT WE OFFER PARTNERS */}
      <section className="py-24 md:py-36 bg-nbc-offwhite">
         <div className="container mx-auto px-6 md:px-12">
            <Reveal className="mb-16 text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                 <span className="h-px w-10 bg-nbc-gold" />
                 <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                   Our Value Proposition
                 </span>
                 <span className="h-px w-10 bg-nbc-gold" />
              </div>
              <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy">{partnershipsPage.offerings.header}</h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {partnershipsPage.offerings.items.map((item, idx) => {
                  const icons = [Handshake, Shield, PieChart, TrendingUp, Cpu, Scale];
                  const Icon = icons[idx] || Handshake;
                  return (
                    <Reveal key={idx} delay={idx * 0.1} className="bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 group">
                       <div className="w-12 h-12 bg-nbc-navy/5 rounded-full flex items-center justify-center text-nbc-navy mb-6 group-hover:bg-nbc-gold group-hover:text-white transition-colors duration-300">
                          <Icon className="w-6 h-6" />
                       </div>
                       <h3 className="text-lg font-bold text-nbc-navy mb-3">{item.title}</h3>
                       <p className="text-nbc-navy/70 text-sm leading-relaxed">{item.text}</p>
                    </Reveal>
                  );
               })}
            </div>
         </div>
      </section>

      {/* SECTION 4: PARTNERSHIP MODELS */}
      <section className="py-24 md:py-36 bg-nbc-navy text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-10"></div>
         <div className="container mx-auto px-6 md:px-12 relative z-10">
            <Reveal className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-medium mb-6">{partnershipsPage.models.header}</h2>
              <div className="w-12 h-0.5 bg-nbc-gold mx-auto"></div>
            </Reveal>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {partnershipsPage.models.items.map((item, idx) => (
                  <Reveal key={idx} className="bg-white/5 border border-white/10 p-10 rounded-sm hover:bg-white/10 transition-colors duration-300">
                     <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                     <p className="text-nbc-steel/80 text-sm leading-relaxed">{item.text}</p>
                  </Reveal>
               ))}
            </div>
         </div>
      </section>

      {/* SECTION 5: WHY CHOOSE NBC */}
      <section className="py-24 md:py-36 bg-white">
         <div className="container mx-auto px-6 md:px-12">
             <Reveal className="mb-16">
                <div className="flex items-center gap-4 mb-6">
                   <span className="h-px w-10 bg-nbc-gold" />
                   <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                     Strategic Advantage
                   </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy">{partnershipsPage.whyChoose.header}</h2>
             </Reveal>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
                {partnershipsPage.whyChoose.items.map((item, idx) => (
                   <Reveal key={idx} delay={idx * 0.1} className={`pt-8 lg:pt-0 ${idx > 0 ? 'lg:pl-12' : ''}`}>
                      <div className="flex items-start gap-4 mb-4">
                         <div className="mt-1 text-nbc-gold"><Check className="w-5 h-5" /></div>
                         <h3 className="text-xl font-bold text-nbc-navy">{item.title}</h3>
                      </div>
                      <p className="text-nbc-navy/70 leading-relaxed text-base pl-9">{item.text}</p>
                   </Reveal>
                ))}
             </div>
         </div>
      </section>

      {/* SECTION 6: CLOSING STATEMENT (CTA) */}
      <section id="contact" className="py-24 md:py-36 bg-nbc-beige">
         <div className="container mx-auto px-6 md:px-12">
            <Reveal className="max-w-4xl mx-auto text-center bg-white p-12 md:p-20 shadow-sm rounded-sm">
               <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy mb-8">{partnershipsPage.closing.header}</h2>
               <div className="space-y-4 text-nbc-navy/80 text-lg leading-relaxed mb-12">
                  <p>{partnershipsPage.closing.paragraph1}</p>
                  <p>{partnershipsPage.closing.paragraph2}</p>
                  <p>{partnershipsPage.closing.paragraph3}</p>
               </div>
               <Link to="/contact" className="inline-flex items-center justify-center px-9 py-4 bg-nbc-navy text-white text-xs font-bold tracking-[0.15em] uppercase rounded-sm shadow-sm hover:bg-nbc-gold transition-all duration-300 transform hover:-translate-y-0.5">
                  {partnershipsPage.closing.cta} <ArrowRight className="w-4 h-4 ml-2" />
               </Link>
            </Reveal>
         </div>
      </section>
    </div>
  );
};

export default PartnershipsPage;