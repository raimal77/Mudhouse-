import React from 'react';
import FadeIn from './FadeIn';

const BrandStory: React.FC = () => {
  return (
    <section id="story" className="relative py-32 bg-mud-bg overflow-hidden">
      {/* Organic Background Element */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-mud-accent rounded-full blur-3xl mix-blend-multiply" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-mud-gold rounded-full blur-3xl mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <FadeIn>
              <span className="text-mud-gold text-xs font-sans tracking-[0.2em] uppercase mb-4 block">Our Philosophy</span>
              <h2 className="font-serif text-4xl md:text-5xl text-mud-text mb-8 leading-tight">
                Designed With <br />
                <span className="italic text-mud-accent">Intention</span>
              </h2>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="space-y-6 text-mud-text/80 font-sans font-light leading-relaxed text-lg">
                <p>
                  Every corner of The Mudhouse Café is shaped by simplicity and warmth.
                  Natural textures, open views, and soft light create a space where time slows down and conversations feel effortless.
                </p>
                <p>
                  We believe in the quiet power of a well-brewed cup and the mountain air. 
                  Here, you don't just visit; you pause, breathe, and reconnect.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-10 pt-10 border-t border-mud-accent/10">
                <p className="font-serif italic text-2xl text-mud-accent">
                  "This is not just about coffee. It’s about how you feel while holding it."
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Image/Visual */}
          <div className="order-1 lg:order-2 relative">
            <FadeIn delay={0.3}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=2070&auto=format&fit=crop" 
                  alt="Cafe Interior Detail" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-tr-3xl shadow-xl hidden md:block">
                <p className="font-serif text-3xl text-mud-accent">1850m</p>
                <p className="text-[10px] uppercase tracking-widest text-mud-subtle mt-1">Elevation</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;