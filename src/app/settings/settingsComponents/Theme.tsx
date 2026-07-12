'use client'

import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react'; // Added icons

const Theme = () => {

  const [isDark, setIsDark] = useState(false);

  return (
    <div className='my-5 border-b border-[#CFDBD5] pb-6 flex flex-col gap-4'>
      <h3 className='text-xl font-bold text-[#333533]'>Theme Settings</h3>
      
      <div className='flex items-center gap-4'>
      
        <span className='text-sm text-gray-600 font-medium w-20'>
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </span>
        
        <button 
          onClick={() => setIsDark(!isDark)}
          role="switch"
          aria-checked={isDark}
          aria-label="Toggle Dark Mode"

          className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#333533] focus:ring-offset-2 ${
            isDark ? 'bg-[#333533]' : 'bg-gray-300'
          }`}
        >

          <span
            className={`inline-flex h-6 w-6 transform rounded-full bg-white transition-transform duration-300 items-center justify-center shadow-sm ${
              isDark ? 'translate-x-7' : 'translate-x-1'
            }`}
          >
  
            {isDark ? (
              <Moon size={14} className="text-[#333533]" />
            ) : (
              <Sun size={14} className="text-gray-500" />
            )}
          </span>
        </button>
      </div>
    </div>
  );
};

export default Theme;