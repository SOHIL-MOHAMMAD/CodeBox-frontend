'use client'
import React, { useState, useRef, useEffect } from 'react';
import { EllipsisVertical } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function SnippetControls() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const menuRef = useRef<HTMLDivElement>(null);

  // Bahar click karne par menu close karne ka logic
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Generic function URL params update karne ke liye
  const updateQueryString = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`?${params.toString()}`);
    setIsMenuOpen(false); // Action ke baad menu close kar dein
  };

  const currentSort = searchParams.get('sort') || 'newest';

  return (
    <div className="flex items-center justify-between bg-white border border-gray-200 px-4 py-3 rounded-xl mb-6 shadow-sm">
      
      {/* 1. Language Filter */}
      <div className="flex items-center gap-3">
        <label htmlFor="lang-filter" className="text-sm font-medium text-gray-600">
          Language:
        </label>
        <select 
          id="lang-filter"
          onChange={(e) => updateQueryString('language', e.target.value)}
          defaultValue={searchParams.get('language') || ''}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-gray-900 focus:border-gray-900 block p-2 outline-none cursor-pointer transition-colors"
        >
          <option value="">All</option>
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="python">Python</option>
          <option value="css">CSS</option>
          <option value="html">HTML</option>
        </select>
      </div>

      {/* 2. Sorting Menu (Ellipsis) */}
      <div className="relative" ref={menuRef}>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`p-2 rounded-full transition-colors focus:outline-none ${isMenuOpen ? 'bg-gray-100 text-gray-900' : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'}`}
          aria-label="Sort options"
        >
          <EllipsisVertical size={20} />
        </button>

        {/* Dropdown Box */}
        {isMenuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-10">
            <div className="px-4 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Sort By
            </div>
            
            <button 
              onClick={() => updateQueryString('sort', 'newest')}
              className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-50 ${currentSort === 'newest' ? 'text-blue-600 font-medium bg-blue-50/50' : 'text-gray-700'}`}
            >
              Newest First
            </button>
            
            <button 
              onClick={() => updateQueryString('sort', 'oldest')}
              className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-50 ${currentSort === 'oldest' ? 'text-blue-600 font-medium bg-blue-50/50' : 'text-gray-700'}`}
            >
              Oldest First
            </button>

            <button 
              onClick={() => updateQueryString('sort', 'a-z')}
              className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-50 ${currentSort === 'a-z' ? 'text-blue-600 font-medium bg-blue-50/50' : 'text-gray-700'}`}
            >
              A - Z
            </button>

            <button 
              onClick={() => updateQueryString('sort', 'z-a')}
              className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-50 ${currentSort === 'z-a' ? 'text-blue-600 font-medium bg-blue-50/50' : 'text-gray-700'}`}
            >
              Z - A
            </button>
          </div>
        )}
      </div>
      
    </div>
  );
}