import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <HeroSection />
        {/* Additional homepage sections can be added here in future phases */}
      </main>
    </div>
  );
}

export default App;
