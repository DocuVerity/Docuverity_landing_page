import React, { useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/site/Hero';
import { CapabilityStrip } from '../components/site/CapabilityStrip';
import { Capabilities } from '../components/site/Capabilities';
import { Workflow } from '../components/site/Workflow';
import { Performance } from '../components/site/Performance';
import { ExtractionModes } from '../components/site/ExtractionModes';
import { UseCases } from '../components/site/UseCases';
import { Contact } from '../components/site/Contact';

export const Home: React.FC = () => {
  useEffect(() => {
    // Scroll reveal observer for subtle fade-up transitions
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-royal-500 selection:text-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <CapabilityStrip />
        <div className="reveal">
          <Capabilities />
        </div>
        <div className="reveal">
          <Workflow />
        </div>
        <div className="reveal">
          <Performance />
        </div>
        <div className="reveal">
          <ExtractionModes />
        </div>
        <div className="reveal">
          <UseCases />
        </div>
        <div className="reveal">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
