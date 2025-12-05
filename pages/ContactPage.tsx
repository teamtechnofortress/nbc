
import React, { useEffect } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { content } from '../content';
import Reveal from '../components/Reveal';

const ContactPage: React.FC = () => {
  const { contactPage } = content;

  // Fallback to prevent crash if content is missing
  if (!contactPage) {
    return <div className="min-h-screen flex items-center justify-center bg-white"><div className="w-8 h-8 border-4 border-nbc-navy border-t-nbc-gold rounded-full animate-spin"></div></div>;
  }

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[50vh] w-full flex items-center pt-32 pb-20 bg-nbc-navy overflow-hidden">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 w-full bg-gradient-to-r from-nbc-navy via-nbc-navy/95 to-nbc-navy/50 z-10" />
           <img
             src="https://picsum.photos/1920/1080?image=1031"
             alt="Contact Background"
             className="absolute right-0 top-0 w-full h-full object-cover opacity-[0.1] animate-fade-in"
           />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-20">
           <Reveal className="max-w-4xl">
             <div className="flex items-center gap-4 mb-6 md:mb-8">
                <span className="h-px w-10 bg-nbc-gold" />
                <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
                  Contact Us
                </span>
             </div>
             <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-[1.2] mb-6 md:mb-8 tracking-tight">
               {contactPage.hero.headline}
             </h1>
             <p className="text-lg md:text-xl text-nbc-steel mb-8 md:mb-10 leading-relaxed max-w-2xl border-l border-nbc-gold/30 pl-6">
               {contactPage.hero.subheadline}
             </p>
           </Reveal>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-nbc-gold/20 via-transparent to-transparent" />
      </section>

      {/* SECTION 2: CONTACT CONTENT */}
      <section className="py-24 md:py-36 bg-white">
        <div className="container mx-auto px-6 md:px-12">
           <div className="flex flex-col lg:flex-row gap-16">
              
              {/* Contact Info */}
              <Reveal className="w-full lg:w-1/3">
                 <h2 className="text-2xl font-medium text-nbc-navy mb-8">{contactPage.info.header}</h2>
                 <div className="space-y-8">
                    <div className="flex items-start gap-4">
                       <div className="w-10 h-10 bg-nbc-navy/5 rounded-sm flex items-center justify-center text-nbc-navy flex-shrink-0">
                          <MapPin className="w-5 h-5" />
                       </div>
                       <div>
                          <h3 className="font-bold text-nbc-navy text-sm uppercase tracking-wide mb-1">Headquarters</h3>
                          <p className="text-nbc-navy/70 leading-relaxed whitespace-pre-line">{contactPage.info.address}</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-4">
                       <div className="w-10 h-10 bg-nbc-navy/5 rounded-sm flex items-center justify-center text-nbc-navy flex-shrink-0">
                          <Mail className="w-5 h-5" />
                       </div>
                       <div>
                          <h3 className="font-bold text-nbc-navy text-sm uppercase tracking-wide mb-1">Email</h3>
                          <a href={`mailto:${contactPage.info.email}`} className="text-nbc-navy/70 hover:text-nbc-gold transition-colors">{contactPage.info.email}</a>
                       </div>
                    </div>
                    <div className="flex items-start gap-4">
                       <div className="w-10 h-10 bg-nbc-navy/5 rounded-sm flex items-center justify-center text-nbc-navy flex-shrink-0">
                          <Phone className="w-5 h-5" />
                       </div>
                       <div>
                          <h3 className="font-bold text-nbc-navy text-sm uppercase tracking-wide mb-1">Phone</h3>
                          <p className="text-nbc-navy/70">{contactPage.info.phone}</p>
                       </div>
                    </div>
                 </div>
              </Reveal>

              {/* Contact Form */}
              <Reveal className="w-full lg:w-2/3 bg-nbc-offwhite p-10 md:p-12 rounded-sm border border-gray-100" delay={0.2}>
                 <h2 className="text-2xl font-medium text-nbc-navy mb-8">{contactPage.form.header}</h2>
                 <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-nbc-navy/60">{contactPage.form.nameLabel}</label>
                          <input type="text" className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-nbc-gold focus:ring-0 outline-none transition-colors rounded-sm text-nbc-navy" placeholder="Enter your full name" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-nbc-navy/60">{contactPage.form.emailLabel}</label>
                          <input type="email" className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-nbc-gold focus:ring-0 outline-none transition-colors rounded-sm text-nbc-navy" placeholder="Enter your email" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-wider text-nbc-navy/60">{contactPage.form.subjectLabel}</label>
                       <input type="text" className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-nbc-gold focus:ring-0 outline-none transition-colors rounded-sm text-nbc-navy" placeholder="Subject of your message" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-wider text-nbc-navy/60">{contactPage.form.messageLabel}</label>
                       <textarea rows={5} className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-nbc-gold focus:ring-0 outline-none transition-colors rounded-sm text-nbc-navy resize-none" placeholder="Write your message here..."></textarea>
                    </div>
                    <button type="submit" className="inline-flex items-center justify-center px-8 py-3 bg-nbc-navy text-white text-xs font-bold tracking-[0.15em] uppercase rounded-sm shadow-sm hover:bg-nbc-gold transition-all duration-300">
                       {contactPage.form.submitButton} <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                 </form>
              </Reveal>

           </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
