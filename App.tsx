import React from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PromptGenerator } from './components/PromptGenerator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0B0C15] text-white selection:bg-brand-primary selection:text-white flex flex-col">
      <Header />
      <main className="flex-grow pt-8">
        <PromptGenerator />
      </main>
      <Footer />
    </div>
  );
};

export default App;