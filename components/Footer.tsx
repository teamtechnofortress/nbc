
import React from 'react';
import { Linkedin, Youtube, Twitter } from 'lucide-react';
import { content } from '../content';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const { footer } = content;

  return (
    <footer className="bg-nbc-navy text-white pt-24 pb-12 border-t border-nbc-steel/10">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
            {/* Brand Column */}
            <div className="md:col-span-4 lg:col-span-5">
                <Link to="/" className="text-4xl font-bold tracking-tighter text-white block mb-6">NBC</Link>
                <p className="text-nbc-steel text-base max-w-xs leading-relaxed">Strategic investments at the heart of Saudi Arabia’s transformation.</p>
            </div>

            {/* Links Columns */}
            <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
                <div className="flex flex-col gap-6">
                    <span className="text-nbc-gold font-bold uppercase tracking-widest text-xs">Company</span>
                    <Link to="/about" className="text-sm text-nbc-steel hover:text-white transition-colors">About Us</Link>
                    <Link to="/vision2030" className="text-sm text-nbc-steel hover:text-white transition-colors">Vision 2030</Link>
                    <Link to="/partnerships" className="text-sm text-nbc-steel hover:text-white transition-colors">Partnerships</Link>
                </div>
                <div className="flex flex-col gap-6">
                    <span className="text-nbc-gold font-bold uppercase tracking-widest text-xs">Business</span>
                    <Link to="/portfolio" className="text-sm text-nbc-steel hover:text-white transition-colors">Portfolio</Link>
                    <Link to="/sectors" className="text-sm text-nbc-steel hover:text-white transition-colors">Sectors</Link>
                    <Link to="/contact" className="text-sm text-nbc-steel hover:text-white transition-colors">Contact</Link>
                </div>
                <div className="col-span-2 md:col-span-1">
                     <span className="text-nbc-gold font-bold uppercase tracking-widest text-xs mb-6 block">Connect</span>
                     <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-nbc-gold transition-all duration-300 text-white"><Linkedin className="w-5 h-5" /></a>
                        <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-nbc-gold transition-all duration-300 text-white"><Youtube className="w-5 h-5" /></a>
                        <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-nbc-gold transition-all duration-300 text-white"><Twitter className="w-5 h-5" /></a>
                    </div>
                </div>
            </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-nbc-steel/40 border-t border-white/5 pt-8">
            <p>{footer.copyright}</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
