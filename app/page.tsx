'use client';

import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import AboutBusinessCard from '../components/AboutBusinessCard';
import Services from '../components/Services';
import MerchandisePreview from '../components/MerchandisePreview';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';
import Contact from '@/components/Contact';

const App = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans text-gray-900 bg-white">
      <Navigation isOpen={isNavOpen} setIsOpen={setIsNavOpen} />
      <Hero />
      <AboutBusinessCard />
      <MerchandisePreview />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;