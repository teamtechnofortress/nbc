import React, { useEffect } from 'react';
import { ArrowRight, Target, ShieldCheck, Briefcase, Globe, Users, Lightbulb, Gavel } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import Reveal from '../components/Reveal';

const AboutPage: React.FC = () => {
  const { aboutPage } = content;

  // Safety check
  if (!aboutPage) return <div className="min-h-screen bg-white"></div>;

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
            src="https://picsum.photos/1920/1080?image=1076"
            alt="About NBC Background"
            className="absolute right-0 top-0 w-full h-full object-cover opacity-[0.1] animate-fade-in"
          />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-20">
           <Reveal className="max-w-4xl">
             <div className="flex items-center gap-4 mb-6 md:mb-8">
                <span className="h-px w-10 bg-nbc-gold" />
                <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                  About NBC
                </span>
             </div>
             <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-[1.2] mb-6 md:mb-8 tracking-tight">
               {aboutPage.hero.headline}
             </h1>
             <p className="text-lg md:text-xl text-nbc-steel mb-8 md:mb-10 leading-relaxed max-w-2xl border-l border-nbc-gold/30 pl-6">
               {aboutPage.hero.subheadline}
             </p>
             <Link
              to="/portfolio"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 bg-nbc-gold text-white text-xs font-bold tracking-[0.15em] uppercase rounded-sm shadow-sm hover:shadow-lg hover:bg-white hover:text-nbc-navy transition-all duration-300 transform hover:-translate-y-0.5"
            >
              {aboutPage.hero.cta}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
           </Reveal>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-nbc-gold/20 via-transparent to-transparent" />
      </section>

      {/* SECTION 2: WHO WE ARE */}
      <section className="py-24 md:py-36 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <Reveal className="w-full lg:w-1/2">
               <div className="flex items-center gap-4 mb-6">
                 <span className="h-px w-10 bg-nbc-gold" />
                 <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                   {aboutPage.whoWeAre.header}
                 </span>
               </div>
               <div className="space-y-6 text-nbc-navy/80 text-lg leading-relaxed">
                 <p>{aboutPage.whoWeAre.paragraph1}</p>
                 <p>{aboutPage.whoWeAre.paragraph2}</p>
               </div>
               <div className="mt-8">
                 <Link
                   to="/portfolio"
                   className="inline-flex items-center text-nbc-navy font-bold text-xs tracking-[0.15em] border-b border-nbc-navy/20 pb-0.5 hover:border-nbc-gold hover:text-nbc-gold transition-colors duration-300 uppercase"
                 >
                   {aboutPage.whoWeAre.cta}
                   <ArrowRight className="w-4 h-4 ml-2" />
                 </Link>
               </div>
            </Reveal>
            <Reveal className="w-full lg:w-1/2" delay={0.2}>
               <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-lg">
                 <img 
                    src={aboutPage.whoWeAre.image} 
                    alt="Who We Are" 
                    className="w-full h-full object-cover"
                 />
                 <div className="absolute inset-0 border-[8px] border-nbc-navy/5 pointer-events-none"></div>
               </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: NESMA GROUP MEMBER */}
      <section className="py-24 md:py-36 bg-nbc-offwhite relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <Reveal className="max-w-4xl">
             <div className="flex items-center gap-4 mb-6">
               <span className="h-px w-10 bg-nbc-gold" />
               <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                 Group Affiliation
               </span>
             </div>
             <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy leading-tight mb-8">
               {aboutPage.nesmaGroup.header}
             </h2>
             <div className="w-12 h-0.5 bg-nbc-gold mb-10"></div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-nbc-navy/80 text-lg leading-relaxed">
               <p>{aboutPage.nesmaGroup.paragraph1}</p>
               <p>{aboutPage.nesmaGroup.paragraph2}</p>
             </div>
             <div className="mt-10">
                <a
                  href={aboutPage.nesmaGroup.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-9 py-4 bg-nbc-navy text-white text-xs font-bold tracking-[0.15em] uppercase rounded-sm shadow-sm hover:bg-nbc-gold transition-all duration-300"
                >
                  {aboutPage.nesmaGroup.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
             </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: VISION, MISSION, VALUES */}
      <section className="py-24 md:py-36 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          
          <Reveal className="mb-20">
             <div className="flex items-center justify-center gap-4 mb-4">
                 <span className="h-px w-10 bg-nbc-gold" />
                 <span className="text-nbc-gold font-bold tracking-[0.2em] text-xs uppercase">
                   Core Principles
                 </span>
                 <span className="h-px w-10 bg-nbc-gold" />
              </div>
             <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy text-center mb-12">
               {aboutPage.visionValues.header}
             </h2>

             {/* Vision & Mission Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
               <div className="bg-nbc-navy p-10 rounded-sm text-white relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-6 opacity-10">
                    <Target size={120} />
                  </div>
                  <h3 className="text-2xl font-medium mb-4 relative z-10">{aboutPage.visionValues.vision.title}</h3>
                  <p className="text-nbc-steel/90 text-lg leading-relaxed relative z-10">{aboutPage.visionValues.vision.text}</p>
               </div>
               <div className="bg-nbc-beige p-10 rounded-sm text-nbc-navy relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-6 opacity-5 text-nbc-navy">
                    <Briefcase size={120} />
                  </div>
                  <h3 className="text-2xl font-medium mb-4 relative z-10">{aboutPage.visionValues.mission.title}</h3>
                  <p className="text-nbc-navy/80 text-lg leading-relaxed relative z-10">{aboutPage.visionValues.mission.text}</p>
               </div>
             </div>
          </Reveal>

          {/* Core Values Grid */}
          <Reveal delay={0.2}>
            <h3 className="text-xl font-bold text-nbc-navy mb-10 text-center uppercase tracking-widest">Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {aboutPage.visionValues.values.map((value, idx) => {
                 const icons = [ShieldCheck, Lightbulb, Gavel, Users, Globe];
                 const Icon = icons[idx] || ShieldCheck;
                 return (
                    <div key={idx} className="bg-white p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-nbc-gold/30 transition-all duration-300 rounded-sm flex flex-col items-center text-center group">
                      <div className="mb-4 text-nbc-gold group-hover:scale-110 transition-transform duration-300">
                        <Icon size={32} strokeWidth={1.5} />
                      </div>
                      <h4 className="text-nbc-navy font-bold text-sm uppercase tracking-wider mb-3">{value.title}</h4>
                      <p className="text-nbc-navy/60 text-sm leading-relaxed">{value.text}</p>
                    </div>
                 );
              })}
            </div>
          </Reveal>

        </div>
      </section>

      {/* SECTION 5: STRATEGIC ROLE */}
      <section className="py-24 md:py-36 bg-nbc-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
             <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 opacity-10"></div>
             <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-nbc-gold/10 rounded-full blur-[100px] translate-y-1/2 translate-x-1/2 opacity-10"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <Reveal>
             <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-3xl md:text-4xl font-medium mb-6">
                 {aboutPage.strategicRole.header}
               </h2>
               <div className="w-12 h-0.5 bg-nbc-gold mx-auto mb-8"></div>
               <p className="text-nbc-steel text-lg md:text-xl font-light">
                 {aboutPage.strategicRole.intro}
               </p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {aboutPage.strategicRole.pillars.map((pillar, idx) => (
                 <div key={idx} className="bg-white/5 p-8 rounded-sm hover:bg-white/10 transition-colors duration-300 border border-white/5 group">
                   <div className="flex items-start gap-4">
                     <div className="mt-1 min-w-[24px]">
                       <div className="w-6 h-6 rounded-full bg-nbc-gold/20 flex items-center justify-center text-nbc-gold group-hover:bg-nbc-gold group-hover:text-nbc-navy transition-colors">
                          <span className="text-xs font-bold">{idx + 1}</span>
                       </div>
                     </div>
                     <div>
                       <h3 className="text-white font-medium text-lg mb-2">{pillar.title}</h3>
                       <p className="text-nbc-steel/70 text-sm leading-relaxed">{pillar.text}</p>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
             
             <div className="mt-16 text-center">
               <Link
                to="/partnerships"
                className="inline-flex items-center justify-center gap-3 px-9 py-4 border border-white/20 text-white bg-transparent text-xs font-bold tracking-[0.15em] uppercase rounded-sm hover:bg-white hover:text-nbc-navy transition-all duration-300"
              >
                {aboutPage.strategicRole.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
             </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: GOVERNANCE */}
      <section id="governance" className="py-24 md:py-36 bg-nbc-beige">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal className="max-w-5xl mx-auto bg-white p-10 md:p-16 shadow-sm rounded-sm border-l-4 border-nbc-gold">
             <div className="flex items-center gap-4 mb-6">
               <span className="h-px w-10 bg-nbc-gold" />
               <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                 Transparency & Trust
               </span>
             </div>
             <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy mb-8">
               {aboutPage.governance.header}
             </h2>
             <div className="space-y-6 text-nbc-navy/80 text-lg leading-relaxed mb-10">
               <p>{aboutPage.governance.paragraph1}</p>
               <p>{aboutPage.governance.paragraph2}</p>
             </div>
             <Link
               to="/contact"
               className="inline-flex items-center justify-center px-9 py-4 bg-nbc-navy text-white text-xs font-bold tracking-[0.15em] uppercase rounded-sm shadow-sm hover:bg-nbc-gold transition-all duration-300"
             >
               {aboutPage.governance.cta}
               <ArrowRight className="w-4 h-4 ml-2" />
             </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;