import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import Reveal from './Reveal';

const About: React.FC = () => {
  const { about } = content;

  return (
    <section id="about" className="relative bg-white w-full overflow-hidden py-24 md:py-36">
      {/* Right-Side Full Bleed Image (Desktop) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-1/2 bg-gray-50">
        <img
          src={about.image}
          alt="NBC Strategic Meeting"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row">
          
          {/* Mobile Image (Stacked first on mobile to preserve layout flow) */}
          <div className="block lg:hidden w-full h-72 md:h-96 relative mb-8">
             <img
              src={about.image}
              alt="NBC Strategic Meeting"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text Column */}
          <Reveal className="w-full lg:w-1/2 lg:pr-16 bg-white">
            {/* Section Tag / Label - Standardized Format */}
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-nbc-gold"></span>
              <span className="text-nbc-gold font-bold text-xs tracking-[0.2em] uppercase">
                About Us
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl md:text-4xl font-medium text-nbc-navy leading-tight mb-6">
              {about.headline}
            </h2>

            {/* Separator Line */}
            <div className="w-12 h-1 bg-nbc-gold mb-6"></div>

            {/* Body */}
            <div className="space-y-6 text-nbc-navy/80 text-lg leading-relaxed max-w-prose mt-4">
              <p>{about.paragraph1}</p>
              <p>{about.paragraph2}</p>
            </div>

            {/* Minimal CTA */}
            <div className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center text-nbc-navy font-bold text-xs tracking-[0.15em] border-b border-nbc-navy/20 pb-0.5 hover:border-nbc-gold hover:text-nbc-gold transition-colors duration-300 uppercase"
              >
                {about.ctaText}
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default About;