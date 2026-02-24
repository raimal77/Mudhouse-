import React from 'react';
import { Instagram } from 'lucide-react';
import FadeIn from './FadeIn';
import { INSTAGRAM_POSTS } from '../constants';

const InstagramFeed: React.FC = () => {
  return (
    <section className="py-24 bg-mud-bg px-6">
      <div className="max-w-7xl mx-auto text-center">
        <FadeIn>
          <h2 className="font-serif text-3xl text-mud-text mb-2">
            From Our Community
          </h2>
          <a href="#" className="inline-flex items-center gap-2 text-mud-subtle hover:text-mud-accent transition-colors font-sans text-sm mb-12">
            <Instagram size={16} />
            @TheMudhouseCafe
          </a>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INSTAGRAM_POSTS.map((src, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="aspect-square bg-stone-200 overflow-hidden relative group cursor-pointer">
                <img 
                  src={src} 
                  alt="Instagram post" 
                  className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-75"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Instagram className="text-white" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <FadeIn delay={0.4}>
          <p className="mt-8 font-serif italic text-mud-subtle">Follow along for daily café moments.</p>
        </FadeIn>
      </div>
    </section>
  );
};

export default InstagramFeed;