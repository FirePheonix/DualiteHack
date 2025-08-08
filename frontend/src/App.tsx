import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProjectCards from './components/ProjectCards';
import BottomSection from './components/BottomSection';

function App() {
  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <Header />
      <HeroSection />
      <ProjectCards />
      <BottomSection />
    </div>
  );
}

export default App;
