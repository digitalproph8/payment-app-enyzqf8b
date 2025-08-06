import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ValueProposition from './components/ValueProposition';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-white min-h-screen">
      <Header />
      <Hero />
      <ValueProposition />
      <Features />
      <SocialProof />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;