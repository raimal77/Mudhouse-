import React from 'react';
import FadeIn from './FadeIn';
import { IMAGES } from '../constants';

const galleryImages = [
  IMAGES.GALLERY_1,
  IMAGES.GALLERY_2,
  IMAGES.GALLERY_3,
  IMAGES.GALLERY_4,
  IMAGES.INTERIOR_1,
];

const Gallery: React.FC = () => {
  return (
    <section className="py-24 bg-white border-t border-stone-100">
      <div className="px-6 mb-12 flex justify-between items-end max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="font-serif text-3xl md:text-4xl text-mud-text">
            Moments Worth Staying For
          </h2>
        </FadeIn>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="w-full overflow-x-auto no-scrollbar pl-6 md:pl-[calc((100vw-80rem)/2)] pb-8">
        <div className="flex gap-6 w-max">
          {galleryImages.map((src, index) => (
            <FadeIn key={index} delay={index * 0.1} direction="none" className="w-[80vw] md:w-[400px] aspect-[3/4] flex-shrink-0 overflow-hidden">
              <img 
                src={src} 
                alt={`Gallery ${index}`} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </FadeIn>
          ))}
          {/* Spacer for right padding */}
          <div className="w-6 md:w-24 shrink-0" />
        </div>
      </div>
    </section>
  );
};

export default Gallery;