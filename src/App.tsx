import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkspaceGallery } from './components/WorkspaceGallery';
import { WhatYouCanDo } from './components/WhatYouCanDo';
import { TheJourney } from './components/TheJourney';
import { SupportDevelopment } from './components/SupportDevelopment';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/25 selection:text-emerald-200">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <WorkspaceGallery />
        <WhatYouCanDo />
        <TheJourney />
        <SupportDevelopment />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
