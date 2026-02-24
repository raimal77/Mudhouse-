import React from 'react';
import { Wifi, BatteryCharging, Armchair, Coffee } from 'lucide-react';
import FadeIn from './FadeIn';

const CommunitySpace: React.FC = () => {
  return (
    <section id="space" className="py-24 md:py-32 bg-mud-bg px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
        
        {/* Text Side */}
        <div className="md:w-1/2">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-5xl text-mud-text mb-8">
              Where Ideas Brew
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="font-sans text-mud-text/80 text-lg leading-relaxed mb-12">
              Built for thinkers, creators, travelers, and quiet dreamers.
              A place to work, reflect, meet, or simply exist without hurry.
              Whether you are drafting your next novel or simply watching the mountains change colors.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 gap-8">
            <FadeIn delay={0.3} className="flex items-center gap-4 text-mud-accent">
              <Wifi strokeWidth={1.5} size={24} />
              <span className="font-sans text-sm tracking-wide text-mud-text">Free Wi-Fi</span>
            </FadeIn>
            <FadeIn delay={0.4} className="flex items-center gap-4 text-mud-accent">
              <BatteryCharging strokeWidth={1.5} size={24} />
              <span className="font-sans text-sm tracking-wide text-mud-text">Charging Points</span>
            </FadeIn>
            <FadeIn delay={0.5} className="flex items-center gap-4 text-mud-accent">
              <Armchair strokeWidth={1.5} size={24} />
              <span className="font-sans text-sm tracking-wide text-mud-text">Comfortable Seating</span>
            </FadeIn>
            <FadeIn delay={0.6} className="flex items-center gap-4 text-mud-accent">
              <Coffee strokeWidth={1.5} size={24} />
              <span className="font-sans text-sm tracking-wide text-mud-text">Peaceful Ambiance</span>
            </FadeIn>
          </div>
        </div>

        {/* Visual Side - Abstract or Minimal */}
        <div className="md:w-1/2 w-full h-[500px] relative bg-stone-100 overflow-hidden">
          <FadeIn delay={0.2} className="w-full h-full">
            <img 
               src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=2069&auto=format&fit=crop"
               alt="Workspace view"
               className="w-full h-full object-cover"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default CommunitySpace;