import React, { useState } from 'react';
import { ClipboardDocumentIcon, CheckIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';

interface OutputSectionProps {
  result: string | null;
  isLoading: boolean;
  error: string | null;
}

export const OutputSection: React.FC<OutputSectionProps> = ({ result, isLoading, error }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const element = document.createElement("a");
    const file = new Blob([result], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "prompt_bhasha_output.txt";
    document.body.appendChild(element);
    element.click();
  };

  if (error) {
    return (
      <div className="w-full p-6 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-200 text-center animate-pulse">
        {error}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="w-full p-12 rounded-2xl bg-brand-surface border border-white/5 flex flex-col items-center justify-center text-center">
        <div className="relative w-16 h-16 mb-4">
          <div className="absolute inset-0 border-4 border-brand-primary/30 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-t-brand-glow rounded-full animate-spin"></div>
        </div>
        <h3 className="text-lg font-medium text-white mb-1">Optimizing...</h3>
        <p className="text-sm text-gray-500">Converting your idea into AI magic</p>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="w-full animate-fade-in-up">
       <label className="block text-brand-glow text-sm font-medium mb-3 ml-1 flex justify-between">
         <span>Final AI Prompt (Ready to Use)</span>
         <span className="text-xs text-gray-500">English • Optimized</span>
      </label>
      
      <div className="relative group rounded-2xl bg-gradient-to-br from-brand-surface to-[#1A1D2D] border border-brand-primary/30 shadow-2xl overflow-hidden">
        {/* Decorative Top Line */}
        <div className="h-1 w-full bg-gradient-to-r from-brand-primary via-brand-glow to-brand-primary"></div>
        
        <div className="p-6 md:p-8">
          <p className="font-mono text-gray-100 text-lg leading-relaxed whitespace-pre-wrap">
            {result}
          </p>
        </div>

        <div className="bg-black/20 p-4 flex items-center justify-end gap-3 border-t border-white/5 backdrop-blur-sm">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ArrowDownTrayIcon className="w-4 h-4" />
            Download
          </button>
          
          <button
            onClick={handleCopy}
            className={`
              flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300
              ${copied 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                : 'bg-brand-primary hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
              }
            `}
          >
            {copied ? (
              <>
                <CheckIcon className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <ClipboardDocumentIcon className="w-4 h-4" />
                Copy Prompt
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};