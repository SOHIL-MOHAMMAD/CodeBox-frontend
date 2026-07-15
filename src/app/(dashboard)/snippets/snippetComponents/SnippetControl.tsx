"use client";

import React, { useState, useRef, useEffect } from 'react';
import { EllipsisVertical } from 'lucide-react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function SnippetControls() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const updateQueryString = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    setIsMenuOpen(false);
  };

  const currentSort = searchParams.get('sort') || 'newest';
  const currentLang = searchParams.get('language') || '';

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-gray-900/30 border border-gray-800 rounded-xl mb-8 backdrop-blur-sm">
      
      {/* Language Filter */}
      <div className="flex items-center gap-3">
        <label htmlFor="lang-filter" className="text-sm font-medium text-gray-400">
          Filter:
        </label>
        <select 
          id="lang-filter"
          onChange={(e) => updateQueryString('language', e.target.value)}
          value={currentLang}
          className="bg-gray-800 text-gray-200 text-sm rounded-lg border border-gray-700 px-3 py-2 outline-none focus:ring-2 focus:ring-[#CFDBD5] cursor-pointer transition-all"
        >
          <option value="">All Languages</option>
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="python">Python</option>
          <option value="css">CSS</option>
          <option value="html">HTML</option>
        </select>
      </div>

      {/* Sorting Menu */}
      <div className="relative" ref={menuRef}>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`p-2 rounded-lg transition-all ${isMenuOpen ? 'bg-gray-800 text-[#CFDBD5]' : 'hover:bg-gray-800 text-gray-400'}`}
        >
          <EllipsisVertical size={20} />
        </button>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute right-0 mt-2 w-48 bg-[#1E1E24] rounded-xl shadow-2xl border border-gray-800 py-2 z-50"
            >
              <div className="px-4 py-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                Sort By
              </div>
              
              {['newest', 'oldest', 'a-z', 'z-a'].map((sortKey) => (
                <button 
                  key={sortKey}
                  onClick={() => updateQueryString('sort', sortKey)}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-800 ${currentSort === sortKey ? 'text-[#CFDBD5] bg-gray-800/50' : 'text-gray-300'}`}
                >
                  {sortKey.charAt(0).toUpperCase() + sortKey.slice(1).replace('-', ' ')}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}