import React from 'react';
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
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <CapabilityStrip />
        <Capabilities />
        <Workflow />
        <Performance />
        <ExtractionModes />
        <UseCases />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};
export default Home;
