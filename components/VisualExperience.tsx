import React from 'react';
import { IMAGES } from '../constants';
import FadeIn from './FadeIn';

const VisualExperience: React.FC = () => {
  return (
    <section className="bg-mud-bg px-6 pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        {/* Image 1 */}
        <FadeIn className="relative aspect-[4/5] overflow-hidden group">
          <img 
            src={IMAGES.INTERIOR_1} 
            alt="Cozy seating" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute bottom-6 left-6 text-white/90 font-serif italic text-xl">
            Calm mornings.
          </div>
        </FadeIn>

        {/* Image 2 */}
        <FadeIn delay={0.2} className="relative aspect-[4/5] overflow-hidden group md:mt-24">
          <img 
            src={IMAGES.COFFEE_STEAM} 
            alt="Coffee steam" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute bottom-6 left-6 text-white/90 font-serif italic text-xl">
            Unhurried evenings.
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default VisualExperience;