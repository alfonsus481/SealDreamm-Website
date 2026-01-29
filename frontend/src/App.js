import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ClientsSection from './components/ClientsSection';
import ValuesSection from './components/ValuesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { Toaster } from 'sonner';
import './App.css';

function App() {
  return (
    <div className="App">
      <Toaster position="top-center" richColors />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ClientsSection />
        <ValuesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
