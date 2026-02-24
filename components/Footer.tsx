import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-mud-accent text-mud-bg py-24 px-6 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
         <div className="absolute -top-24 -right-24 w-96 h-96 bg-mud-gold rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-none tracking-tight">
              The <br /> Mudhouse
            </h2>
            <p className="font-sans text-mud-bg/60 max-w-sm font-light text-lg">
              A sanctuary for slow living, good coffee, and meaningful conversations in the heart of the mountains.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-mud-gold mb-8">Explore</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="font-serif text-xl text-mud-bg/80 hover:text-white hover:italic transition-all duration-300">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-mud-gold mb-8">Visit Us</h4>
            <address className="not-italic font-sans text-mud-bg/80 space-y-2 font-light">
              <p>Jibhi Valley, Himachal Pradesh</p>
              <p>Near the Old Bridge</p>
              <p className="pt-4 text-white">Open Daily: 8am - 8pm</p>
              <p className="pt-4">
                <a href="mailto:hello@themudhouse.com" className="hover:text-mud-gold transition-colors">hello@themudhouse.com</a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-mud-bg/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-sans text-xs text-mud-bg/40 uppercase tracking-widest">
            © 2026 The Mudhouse Café. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-mud-bg/60 hover:text-mud-gold transition-colors text-xs uppercase tracking-widest">Instagram</a>
            <a href="#" className="text-mud-bg/60 hover:text-mud-gold transition-colors text-xs uppercase tracking-widest">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;