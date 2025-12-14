import React from 'react';
import { PromptCategory } from '../types';
import { CATEGORIES } from '../constants';

interface CategorySelectProps {
  selected: PromptCategory;
  onSelect: (category: PromptCategory) => void;
}

export const CategorySelect: React.FC<CategorySelectProps> = ({ selected, onSelect }) => {
  return (
    <div className="w-full mb-8">
      <label className="block text-gray-400 text-sm font-medium mb-3 ml-1">
        1. Select Goal (लक्ष्य चुनें)
      </label>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selected === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className={`
                relative flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 group
                ${isSelected 
                  ? 'bg-brand-primary/20 border-brand-primary shadow-[0_0_20px_rgba(79,70,229,0.3)]' 
                  : 'bg-brand-surface border-white/5 hover:border-white/20 hover:bg-white/5'
                }
              `}
            >
              <Icon className={`w-6 h-6 mb-2 transition-colors ${isSelected ? 'text-brand-glow' : 'text-gray-400 group-hover:text-white'}`} />
              <span className={`text-xs font-medium text-center ${isSelected ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                {cat.label}
              </span>
              
              {isSelected && (
                <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-brand-primary/50" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};