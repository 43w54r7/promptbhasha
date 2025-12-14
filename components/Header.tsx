import React from 'react';
import { SparklesIcon } from '@heroicons/react/24/solid';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 sm:px-8 border-b border-white/5 bg-brand-surface/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-saffron-gradient p-2 rounded-lg shadow-lg shadow-orange-500/20">
            <SparklesIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold tracking-tight text-white">
              Prompt<span className="text-brand-glow">Bhasha</span>
            </h1>
            <p className="text-xs text-gray-400 font-sans tracking-wide">AI PROMPTS FOR BHARAT</p>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center gap-4">
            <span className="px-3 py-1 rounded-full border border-brand-accent/30 text-brand-accent text-xs font-medium bg-brand-accent/5">
                v1.0 Beta
            </span>
        </div>
      </div>
    </header>
  );
};