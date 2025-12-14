import React, { useState, useRef } from 'react';
import { IndianLanguage, PromptCategory, GenerationState } from '../types';
import { LANGUAGES, SAMPLE_INPUTS } from '../constants';
import { CategorySelect } from './CategorySelect';
import { OutputSection } from './OutputSection';
import { generateOptimizedPrompt, analyzeImageForPrompt } from '../services/gemini';
import { SparklesIcon, LanguageIcon, PhotoIcon, XMarkIcon } from '@heroicons/react/24/solid';

type Tab = 'text' | 'image';

export const PromptGenerator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('text');
  
  // Text Mode State
  const [text, setText] = useState('');
  const [language, setLanguage] = useState<IndianLanguage>(IndianLanguage.AUTO);
  const [category, setCategory] = useState<PromptCategory>(PromptCategory.IMAGE);

  // Image Mode State
  const [refImage, setRefImage] = useState<string | null>(null);
  const [selfieImage, setSelfieImage] = useState<string | null>(null);
  const [useSelfie, setUseSelfie] = useState(false);
  const [imgContext, setImgContext] = useState('');

  // General State
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    result: null,
    error: null,
  });

  const refInputRef = useRef<HTMLInputElement>(null);
  const selfieInputRef = useRef<HTMLInputElement>(null);

  const handleTextGenerate = async () => {
    if (!text.trim()) return;

    setState({ isLoading: true, result: null, error: null });
    
    try {
      const optimizedPrompt = await generateOptimizedPrompt(text, language, category);
      setState({ isLoading: false, result: optimizedPrompt, error: null });
    } catch (err: any) {
      setState({ 
        isLoading: false, 
        result: null, 
        error: err.message || "Something went wrong" 
      });
    }
  };

  const handleImageGenerate = async () => {
    if (!refImage) return;

    setState({ isLoading: true, result: null, error: null });

    try {
      // Strip prefix for API
      const refBase64 = refImage.split(',')[1];
      const selfieBase64 = useSelfie && selfieImage ? selfieImage.split(',')[1] : null;

      const optimizedPrompt = await analyzeImageForPrompt(refBase64, selfieBase64, imgContext);
      setState({ isLoading: false, result: optimizedPrompt, error: null });
    } catch (err: any) {
      setState({
        isLoading: false,
        result: null,
        error: err.message || "Failed to analyze images"
      });
    }
  };

  const handleSampleClick = (lang: IndianLanguage) => {
    const sample = (SAMPLE_INPUTS as any)[lang];
    if (sample) {
      setLanguage(lang);
      setText(sample);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (s: string | null) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setter(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-20">
      {/* Hero Section */}
      <div className="text-center py-10 md:py-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
          Turn your <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">Indian Imagination</span> into AI Reality
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">
          Type in Hindi, Marathi, Tamil, or any Indian language. We'll craft the perfect English prompt for Midjourney, DALL-E, or ChatGPT.
        </p>
      </div>

      <div className="bg-[#0f111a] rounded-3xl border border-white/5 p-6 md:p-8 shadow-2xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -z-10 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -z-10 transform -translate-x-1/2 translate-y-1/2"></div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-8">
          <div className="bg-brand-surface border border-white/5 p-1 rounded-xl flex gap-1">
            <button 
              onClick={() => { setActiveTab('text'); setState({ isLoading: false, result: null, error: null }); }}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'text' ? 'bg-brand-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              Text to Prompt
            </button>
            <button 
              onClick={() => { setActiveTab('image'); setState({ isLoading: false, result: null, error: null }); }}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'image' ? 'bg-brand-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              <PhotoIcon className="w-4 h-4" />
              Image Analysis
            </button>
          </div>
        </div>

        {activeTab === 'text' ? (
          <>
            <CategorySelect selected={category} onSelect={setCategory} />

            <div className="grid md:grid-cols-[1fr_200px] gap-6 mb-8">
              <div className="flex flex-col">
                 <label className="block text-gray-400 text-sm font-medium mb-3 ml-1 flex justify-between items-center">
                  <span>2. Describe your idea (अपनी बात लिखें)</span>
                  <span className="text-xs text-brand-primary cursor-pointer hover:underline" onClick={() => setText('')}>Clear</span>
                </label>
                <div className="relative h-full">
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Examples: 
- एक भविष्यवादी मुंबई शहर
- A cute robot eating pani puri
- বেনারসি শাড়ি পরা এক মহিলা"
                    className="w-full h-40 md:h-full min-h-[160px] bg-brand-surface border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all resize-none text-lg font-sans leading-relaxed"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                 <label className="block text-gray-400 text-sm font-medium ml-1">
                  3. Language
                </label>
                <div className="relative">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as IndianLanguage)}
                    className="w-full bg-brand-surface border border-white/10 rounded-xl p-4 text-white appearance-none focus:ring-2 focus:ring-brand-primary focus:border-transparent cursor-pointer"
                  >
                    {LANGUAGES.map((lang) => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                  <LanguageIcon className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                </div>

                <div className="mt-auto">
                   <button
                    onClick={handleTextGenerate}
                    disabled={state.isLoading || !text.trim()}
                    className={`
                      w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl transition-all duration-300 transform hover:scale-[1.02]
                      ${!text.trim() || state.isLoading 
                        ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                        : 'bg-saffron-gradient text-white hover:shadow-orange-500/25'
                      }
                    `}
                  >
                    {state.isLoading ? (
                      'Thinking...'
                    ) : (
                      <>
                        <SparklesIcon className="w-6 h-6" />
                        Generate
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
            
            {/* Quick Samples */}
            {!text && (
               <div className="mb-8 flex flex-wrap gap-2">
                 <span className="text-xs text-gray-500 py-1">Try:</span>
                 {Object.entries(SAMPLE_INPUTS).slice(0, 3).map(([lang, txt]) => (
                    <button 
                      key={lang}
                      onClick={() => handleSampleClick(lang as IndianLanguage)}
                      className="text-xs px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 border border-white/5 transition-colors"
                    >
                      {lang}
                    </button>
                 ))}
               </div>
            )}
          </>
        ) : (
          /* Image Analysis UI */
          <div className="mb-8 animate-fade-in">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              
              {/* Reference Image Input */}
              <div className="flex flex-col">
                <label className="block text-brand-glow text-sm font-medium mb-3 ml-1">
                  1. Reference Image (Required)
                </label>
                <div 
                  className={`
                    relative w-full aspect-video rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                    ${refImage ? 'border-brand-primary bg-black' : 'border-white/10 bg-brand-surface hover:bg-white/5 hover:border-brand-primary/50'}
                  `}
                  onClick={() => !refImage && refInputRef.current?.click()}
                >
                  <input 
                    type="file" 
                    ref={refInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={(e) => handleFileChange(e, setRefImage)}
                  />
                  
                  {refImage ? (
                    <>
                      <img src={refImage} alt="Reference" className="w-full h-full object-contain" />
                      <button 
                        onClick={(e) => { e.stopPropagation(); setRefImage(null); }}
                        className="absolute top-2 right-2 bg-black/50 p-1 rounded-full hover:bg-red-500 text-white transition-colors"
                      >
                        <XMarkIcon className="w-5 h-5" />
                      </button>
                    </>
                  ) : (
                    <div className="text-center p-4">
                      <PhotoIcon className="w-10 h-10 text-gray-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-300 font-medium">Click to upload Reference</p>
                      <p className="text-xs text-gray-500 mt-1">Style/Scene Source</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Selfie & Options */}
              <div className="flex flex-col gap-6">
                <div>
                   <label className="flex items-center gap-3 cursor-pointer group mb-3">
                    <div className={`
                      w-5 h-5 rounded border flex items-center justify-center transition-colors
                      ${useSelfie ? 'bg-brand-accent border-brand-accent' : 'border-gray-500 bg-transparent'}
                    `}>
                       {useSelfie && <svg className="w-3.5 h-3.5 text-black font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                    </div>
                    <input 
                      type="checkbox" 
                      className="hidden" 
                      checked={useSelfie} 
                      onChange={() => {
                        setUseSelfie(!useSelfie);
                        if (!useSelfie) {
                          // Allow UI to settle then focus? Not strictly needed.
                        } else {
                          setSelfieImage(null);
                        }
                      }} 
                    />
                    <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                      Use Reference Selfie?
                    </span>
                   </label>
                   
                   {/* Selfie Upload Area */}
                   {useSelfie && (
                     <div 
                       className={`
                         relative w-full h-32 rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                         ${selfieImage ? 'border-brand-accent bg-black' : 'border-white/10 bg-brand-surface hover:bg-white/5 hover:border-brand-accent/50'}
                       `}
                       onClick={() => !selfieImage && selfieInputRef.current?.click()}
                     >
                        <input 
                          type="file" 
                          ref={selfieInputRef} 
                          className="hidden" 
                          accept="image/*" 
                          onChange={(e) => handleFileChange(e, setSelfieImage)}
                        />
                        {selfieImage ? (
                          <>
                            <img src={selfieImage} alt="Selfie" className="w-full h-full object-contain" />
                            <button 
                              onClick={(e) => { e.stopPropagation(); setSelfieImage(null); }}
                              className="absolute top-2 right-2 bg-black/50 p-1 rounded-full hover:bg-red-500 text-white transition-colors"
                            >
                              <XMarkIcon className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                            </div>
                            <span className="text-sm text-gray-400">Upload Selfie for Identity</span>
                          </div>
                        )}
                     </div>
                   )}
                </div>

                <div>
                   <label className="block text-gray-400 text-sm font-medium mb-2 ml-1">
                    Additional Context (Optional)
                   </label>
                   <textarea
                     value={imgContext}
                     onChange={(e) => setImgContext(e.target.value)}
                     placeholder="E.g., Change the background to Mars, make it cinematic..."
                     className="w-full h-24 bg-brand-surface border border-white/10 rounded-xl p-3 text-sm text-white placeholder-gray-600 focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all resize-none"
                   />
                </div>
              </div>
            </div>

            <button
              onClick={handleImageGenerate}
              disabled={state.isLoading || !refImage || (useSelfie && !selfieImage)}
              className={`
                w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl transition-all duration-300 transform hover:scale-[1.02]
                ${state.isLoading || !refImage || (useSelfie && !selfieImage)
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                  : 'bg-indigo-gradient text-white hover:shadow-indigo-500/25'
                }
              `}
            >
              {state.isLoading ? (
                'Analyzing Visuals...'
              ) : (
                <>
                  <SparklesIcon className="w-6 h-6" />
                  Analyze & Generate Prompt
                </>
              )}
            </button>
          </div>
        )}

        <OutputSection 
          result={state.result} 
          isLoading={state.isLoading} 
          error={state.error} 
        />
      </div>
    </div>
  );
};