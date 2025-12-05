import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import Reveal from './Reveal';

const Hero: React.FC = () => {
  const { hero } = content;

  return (
    <section className="relative min-h-[80vh] md:min-h-screen w-full flex items-center pt-28 md:pt-32 pb-20 md:pb-24 overflow-hidden bg-nbc-navy">
      {/* Background with softer fade & image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 w-full md:w-3/4 bg-gradient-to-r from-nbc-navy via-nbc-navy/95 to-nbc-navy/0 z-10" />
        <img
          src={hero.backgroundImage}
          alt="Saudi Arabia Modern Architecture"
          className="absolute right-0 top-0 w-full md:w-2/3 h-full object-cover opacity-[0.1] md:opacity-[0.15] animate-fade-in"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20">
        <Reveal className="max-w-4xl">
          {/* Label with Gold Line - Standardized */}
          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <span className="h-px w-10 bg-nbc-gold" />
            <span className="text-xs tracking-[0.2em] text-nbc-gold uppercase font-bold">
              {hero.label}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-[1.2] mb-8 md:mb-10 tracking-tight">
            {hero.headline}
          </h1>

          <p className="text-lg md:text-xl text-nbc-steel mb-10 md:mb-12 leading-relaxed max-w-xl border-l border-nbc-gold/30 pl-6">
            {hero.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
            <Link
              to="/portfolio"
              className="group inline-flex items-center justify-center gap-3 px-7 md:px-8 py-2.5 md:py-3 bg-nbc-gold text-white text-xs md:text-sm font-bold tracking-[0.15em] uppercase rounded-sm shadow-md hover:shadow-lg hover:bg-white hover:text-nbc-navy transition-all duration-300 transform hover:-translate-y-0.5"
            >
              {hero.primaryCta}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/partnerships"
              className="inline-flex items-center justify-center gap-3 px-7 md:px-8 py-2.5 md:py-3 border border-white/20 text-white bg-transparent text-xs md:text-sm font-bold tracking-[0.15em] uppercase rounded-sm hover:bg-white hover:text-nbc-navy transition-all duration-300"
            >
              {hero.secondaryCta}
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Subtle bottom accent */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-nbc-gold/20 via-transparent to-transparent" />
    </section>
  );
};

export default Hero;