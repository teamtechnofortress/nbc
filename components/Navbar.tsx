
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Us', to: '/about', type: 'page' },
    { name: 'Portfolio', to: '/portfolio', type: 'page' },
    { name: 'Vision 2030', to: '/vision2030', type: 'page' },
    { name: 'Partnerships', to: '/partnerships', type: 'page' },
    { name: 'Contact Us', to: '/contact', type: 'page' },
  ];

  // Helper to handle section links correctly
  const handleLinkClick = (to: string, type: string) => {
    setIsMobileMenuOpen(false);
    
    if (type === 'section') {
      const hash = to.substring(to.indexOf('#'));
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
        window.scrollTo(0,0);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md py-4 border-nbc-steel/10 shadow-sm' 
          : 'bg-white py-6 border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex flex-col group" onClick={() => window.scrollTo(0,0)}>
          <span className="text-3xl font-bold tracking-tighter text-nbc-navy group-hover:opacity-90 transition-opacity">
            NBC
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-12 items-center">
          {navLinks.map((link) => (
             link.type === 'page' ? (
                <Link
                  key={link.name}
                  to={link.to}
                  className="text-sm font-medium text-nbc-navy/80 hover:text-nbc-navy hover:text-nbc-gold transition-colors tracking-wide relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-nbc-gold after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full"
                  onClick={() => window.scrollTo(0,0)}
                >
                  {link.name}
                </Link>
             ) : (
                <Link
                  key={link.name}
                  to={link.to.startsWith('/') ? link.to : `/${link.to}`} 
                  className="text-sm font-medium text-nbc-navy/80 hover:text-nbc-navy hover:text-nbc-gold transition-colors tracking-wide relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-nbc-gold after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </Link>
             )
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-nbc-navy focus:outline-none p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl border-t border-gray-100 animate-fade-in-up h-screen">
          <div className="flex flex-col py-8 px-8 space-y-6">
            {navLinks.map((link) => (
               <Link
                  key={link.name}
                  to={link.to}
                  className="text-nbc-navy font-medium text-2xl border-b border-gray-50 pb-4 hover:text-nbc-gold transition-colors"
                  onClick={() => handleLinkClick(link.to, link.type)}
               >
                  {link.name}
               </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
