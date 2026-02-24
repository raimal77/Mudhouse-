import React from 'react';
import FadeIn from './FadeIn';
import { IMAGES } from '../constants';

const MENU_ITEMS = [
  {
    name: "House Blend Coffee",
    desc: "Smooth, grounded, quietly bold.",
    image: IMAGES.MENU_COFFEE
  },
  {
    name: "Cappuccino",
    desc: "Rich espresso with soft milk foam.",
    image: IMAGES.MENU_CAPPUCCINO
  },
  {
    name: "Artisan Plate",
    desc: "Fresh, comforting, thoughtfully prepared.",
    image: IMAGES.MENU_FOOD
  }
];

const MenuPreview: React.FC = () => {
  return (
    <section id="menu" className="py-32 bg-white px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <FadeIn>
            <span className="text-mud-gold text-xs font-sans tracking-[0.2em] uppercase mb-4 block">The Menu</span>
            <h2 className="font-serif text-5xl md:text-6xl text-mud-text mb-6">
              Crafted, Not Rushed
            </h2>
            <p className="font-sans text-mud-subtle text-lg max-w-xl mx-auto font-light">
              A carefully curated selection made with balance and care, inspired by the seasons of the valley.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
          {MENU_ITEMS.map((item, index) => (
            <FadeIn key={index} delay={index * 0.15}>
              <div className="group cursor-pointer relative">
                <div className="overflow-hidden aspect-[3/4] mb-8 rounded-sm relative">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  />
                </div>
                
                <div className="text-center">
                  <h3 className="font-serif text-3xl text-mud-text mb-3 group-hover:text-mud-gold transition-colors duration-300">{item.name}</h3>
                  <div className="w-8 h-[1px] bg-mud-accent/20 mx-auto mb-4 group-hover:w-16 transition-all duration-500" />
                  <p className="font-sans text-mud-subtle text-sm tracking-wide uppercase">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="text-center mt-24">
          <FadeIn delay={0.3}>
            <button className="group relative px-12 py-5 overflow-hidden bg-mud-text text-white font-sans uppercase tracking-[0.2em] text-xs transition-all duration-300 hover:shadow-xl">
              <span className="relative z-10 group-hover:text-mud-bg transition-colors">Explore Full Menu</span>
              <div className="absolute inset-0 bg-mud-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;