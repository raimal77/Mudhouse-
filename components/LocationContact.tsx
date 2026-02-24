import React from 'react';
import FadeIn from './FadeIn';
import { MapPin, Clock, MessageCircle } from 'lucide-react';

const LocationContact: React.FC = () => {
  return (
    <section id="location" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        
        {/* Info */}
        <div className="md:w-1/3 space-y-12">
          <FadeIn>
            <h2 className="font-serif text-4xl text-mud-text mb-8">
              Find Your Way Here
            </h2>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="text-mud-accent shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-sans font-medium text-mud-text">The Mudhouse Café</h3>
                  <p className="font-sans text-mud-subtle">Jibhi - Banjar Road,<br />Tirthan Valley, Himachal Pradesh<br />India 175123</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="text-mud-accent shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-sans font-medium text-mud-text">Opening Hours</h3>
                  <p className="font-sans text-mud-subtle">Mon - Sun<br />9:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-8 pt-8 border-t border-stone-100">
              <button className="w-full py-3 bg-mud-text text-white font-sans uppercase tracking-widest text-xs hover:bg-mud-accent transition-colors">
                Get Directions
              </button>
              <button className="w-full py-3 border border-mud-text text-mud-text font-sans uppercase tracking-widest text-xs hover:bg-stone-50 transition-colors flex items-center justify-center gap-2">
                <MessageCircle size={16} />
                Message Us
              </button>
            </div>
          </FadeIn>
        </div>

        {/* Map Embed */}
        <FadeIn className="md:w-2/3 h-[400px] md:h-[600px] bg-stone-100 grayscale hover:grayscale-0 transition-all duration-700" delay={0.2}>
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3406.6713926889417!2d77.3755!3d31.6385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3904e30000000001%3A0x123456789abcdef!2sThe%20Mudhouse%20Hostel%20Jibhi!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
             width="100%" 
             height="100%" 
             style={{ border: 0 }} 
             allowFullScreen 
             loading="lazy"
             title="The Mudhouse Cafe Location"
           ></iframe>
        </FadeIn>
      </div>
    </section>
  );
};

export default LocationContact;