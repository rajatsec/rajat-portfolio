import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Projects from './components/Projects';
import CaseStudy from './components/CaseStudy';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsApp from './components/WhatsApp';

function App() {
  useEffect(() => {
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
        });
      });
    });
  }, []);

  return (
    <div className="bg-brand-black min-h-screen">
      <Navbar />
      <Hero />
      <Trust />
      <Services />
      <Pricing />
      <Projects />
      <CaseStudy />
      <About />
      <Contact />
      <Footer />
      <WhatsApp />
    </div>
  );
}

export default App;
