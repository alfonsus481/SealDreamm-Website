import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ClientsSection from './components/ClientsSection';
import ValuesSection from './components/ValuesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CompanyProfilePDF from './pages/CompanyProfilePDF';
import { Toaster } from 'sonner';
import './App.css';

// Main Landing Page
const LandingPage = () => {
  return (
    <>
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
    </>
  );
};

function App() {
  return (
    <div className="App">
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/company-profile" element={<CompanyProfilePDF />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
