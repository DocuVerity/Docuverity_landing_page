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
import { Team } from '../components/site/Team';
import { Contact } from '../components/site/Contact';

export const Home: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    const revealElements = document.querySelectorAll('.reveal, .reveal-group');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col ambient-apple-light selection:bg-royal-500 selection:text-white relative">
      <Header />
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <div className="relative dot-grid-light">
          <CapabilityStrip />
          <Capabilities />
          <Workflow />
        </div>
        <Performance />
        <div className="relative dot-grid-light">
          <ExtractionModes />
          <UseCases />
          <Team />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
