'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const DEBOUNCE_DELAY = 500; // 500ms is standard for smooth search

const SearchBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSearch = searchParams.get('search') ?? '';
  const [search, setSearch] = useState(currentSearch);
  const [isSearching, setIsSearching] = useState(false);

  const updateSearch = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      const trimmed = value.trim();

      if (trimmed.length > 0) {
        params.set('search', trimmed);
      } else {
        params.delete('search');
      }

      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
      setIsSearching(false);
    },
    [pathname, router, searchParams]
  );

  useEffect(() => {
    if (search === currentSearch) return;

    setIsSearching(true);
    const timer = setTimeout(() => {
      updateSearch(search);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [search, currentSearch, updateSearch]);

  const clearSearch = () => {
    setSearch('');
    updateSearch('');
  };

  return (
    <div className="relative w-full max-w-md">
      <Search
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search snippets..."
        className="w-full rounded-full border border-[#CFDBD5] bg-gray-700/50 py-2.5 pl-10 pr-10 text-sm text-[#ffffff] shadow-sm outline-none transition-all focus:border-[#333533] focus:ring-2 focus:ring-[#333533]/20"
      />

      {isSearching && (
        <div className="absolute right-10 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-gray-300 border-t-black" />
      )}

      {search && !isSearching && (
        <button
          onClick={clearSearch}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 transition hover:bg-gray-100"
        >
          <X size={16} className="text-gray-500" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;