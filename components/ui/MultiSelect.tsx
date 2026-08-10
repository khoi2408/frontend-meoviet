'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X, Check } from 'lucide-react';

interface MultiSelectProps {
  options: string[];
  selected: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}

export function MultiSelect({ options, selected, onChange, placeholder = 'Chọn thể loại...' }: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter(item => item !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const handleRemoveOption = (option: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selected.filter(item => item !== option));
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full min-h-[46px] bg-neutral-50 hover:bg-neutral-100/50 border border-neutral-200 focus-within:border-blue-500 focus-within:bg-white rounded-xl p-2 flex items-center justify-between gap-2 cursor-pointer transition-all duration-300"
      >
        <div className="flex flex-wrap gap-1.5 items-center">
          {selected.length > 0 ? (
            selected.map(val => (
              <span
                key={val}
                className="bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5.5 rounded-lg text-xs font-sans font-bold flex items-center gap-1"
              >
                <span>{val}</span>
                <button
                  type="button"
                  onClick={(e) => handleRemoveOption(val, e)}
                  className="hover:bg-blue-100 rounded p-0.5 text-blue-600 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))
          ) : (
            <span className="text-sm text-neutral-400 font-sans pl-2">{placeholder}</span>
          )}
        </div>
        <ChevronDown className="w-4 h-4 text-neutral-400 mr-2 shrink-0" />
      </div>

      {isOpen && (
        <div className="absolute w-full mt-1.5 bg-white border border-neutral-100 rounded-xl shadow-xl z-20 max-h-[220px] overflow-y-auto p-1.5 animate-in fade-in duration-200">
          {options.map(opt => {
            const isChecked = selected.includes(opt);
            return (
              <div
                key={opt}
                onClick={() => handleToggleOption(opt)}
                className="flex items-center justify-between px-3 py-2 hover:bg-neutral-50 rounded-lg cursor-pointer transition-colors duration-200"
              >
                <span className="font-sans text-xs text-neutral-700 font-medium">{opt}</span>
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all duration-200 ${
                  isChecked ? 'bg-blue-600 border-blue-600 text-white' : 'border-neutral-200 bg-white'
                }`}>
                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MultiSelect;
