import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-700 ease-in-out ${
        isScrolled ? 'bg-mud-bg/80 backdrop-blur-md py-4 shadow-sm border-b border-mud-accent/5' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a 
          href="#" 
          className={`font-serif text-3xl tracking-tight font-medium transition-colors duration-500 ${
            isScrolled ? 'text-mud-text' : 'text-white drop-shadow-md'
          }`}
        >
          The Mudhouse
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs tracking-[0.2em] uppercase font-sans font-medium hover:text-mud-gold transition-all duration-300 relative group ${
                isScrolled ? 'text-mud-text/80' : 'text-white/90 hover:text-white drop-shadow-sm'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-0 h-[1px] bg-mud-gold transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-mud-gold' : 'bg-white'}`}></span>
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 rounded-full hover:bg-white/10 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? 'text-mud-text' : 'text-white'} size={24} strokeWidth={1.5} />
          ) : (
            <Menu className={isScrolled ? 'text-mud-text' : 'text-white'} size={24} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-mud-bg h-screen flex flex-col items-center justify-center space-y-8 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-3xl text-mud-text hover:text-mud-accent"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;