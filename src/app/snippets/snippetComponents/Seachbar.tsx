'use client'
import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = () => {
  return (
    <div className='relative w-full max-w-md '>
      <div className='absolute inset-y-0 left-0 pl-3 outline-none flex items-center pointer-events-none'>
        <Search size={18} className="text-gray-400" />
      </div>
      <input 
        type="text" 
        placeholder='Search snippets...' 
        className='w-full pl-10 pr-4 py-2 bg-white border border-[#CFDBD5] rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#333533] focus:border-transparent transition-shadow shadow-sm text-[#242423]' 
      />
    </div>
  );
};

export default SearchBar;