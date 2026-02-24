import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandStory from './components/BrandStory';
import VisualExperience from './components/VisualExperience';
import MenuPreview from './components/MenuPreview';
import CommunitySpace from './components/CommunitySpace';
import Gallery from './components/Gallery';
import InstagramFeed from './components/InstagramFeed';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-mud-bg selection:bg-mud-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <BrandStory />
        <VisualExperience />
        <MenuPreview />
        <CommunitySpace />
        <Gallery />
        <InstagramFeed />
        <LocationContact />
      </main>
      <Footer />
    </div>
  );
};

export default App;