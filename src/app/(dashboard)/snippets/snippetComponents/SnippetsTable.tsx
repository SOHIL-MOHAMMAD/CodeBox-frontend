"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import FetchSnippet from '@/app/services/FetchSnippets'; 
import SnippetActions from './SnippetAction';
import SnippetControls from './SnippetControl';
import { motion, AnimatePresence } from 'framer-motion';

// Types define kiye
interface Snippet {
  id: number;
  title: string;
  description: string;
  language: string;
  created_at: string;
  is_favorite: boolean;
}

interface PaginatedResponse {
  results: Snippet[];
  count: number;
}

interface SnippetsTableProps {
  searchParams?: { [key: string]: string | string[] | undefined };
}

// 1. Type Guard: Yeh batayega TypeScript ko ki data paginated hai ya nahi
const isPaginatedResponse = (data: unknown): data is PaginatedResponse => {
  return typeof data === 'object' && data !== null && 'results' in data && 'count' in data;
};

const formatDate = (dateString: string) => {
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(dateString));
};

const SnippetsTable = ({ searchParams }: SnippetsTableProps) => {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // 2. data ko 'unknown' mana kyunki hum verify kar rahe hain
        const rawData: unknown = await FetchSnippet(searchParams);

        // 3. Type Safe logic
        if (isPaginatedResponse(rawData)) {
          setSnippets(rawData.results);
          setTotalCount(rawData.count);
        } else if (Array.isArray(rawData)) {
          setSnippets(rawData);
          setTotalCount(rawData.length);
        } else {
          setSnippets([]);
          setTotalCount(0);
        }
      } catch (error) {
        console.error("Error fetching snippets:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [searchParams]);

  const getLanguageBadge = (lang: string) => {
    const styles: Record<string, string> = {
      javascript: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
      typescript: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      python: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      css: 'bg-pink-500/10 text-pink-500 border-pink-500/20',
      html: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    };
    return styles[lang.toLowerCase()] || 'bg-gray-500/10 text-gray-500 border-gray-500/20';
  };

  if (loading) return <div className="text-center p-20 text-gray-400">Loading snippets...</div>;

  return (
    <div className="w-full max-w-7xl mx-auto px-8 py-6">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-100">My Library</h2>
        <span className="text-sm font-semibold bg-gray-800 text-gray-300 px-4 py-1.5 rounded-full border border-gray-700">
          {totalCount} Snippets
        </span>
      </div>

      <SnippetControls />

      {snippets.length === 0 ? (
        <div className="text-center py-20 text-gray-500">No snippets found.</div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
        >
          <AnimatePresence>
            {snippets.map((data) => (
              <motion.div 
                key={data.id} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className='group bg-[#1E1E24] border border-gray-800 hover:border-gray-600 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col'
              >
                <Link href={`/snippets/${data.id}`} className="flex-grow">
                  <div className='flex justify-between items-start mb-4'>
                    <h3 className='text-lg font-bold text-gray-100 group-hover:text-[#CFDBD5] transition-colors'>{data.title}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${getLanguageBadge(data.language)}`}>
                      {data.language}
                    </span>
                  </div>
                  <p className='text-sm text-gray-400 mb-6 line-clamp-3 leading-relaxed'>
                    {data.description}
                  </p>
                </Link>

                <div className='border-t border-gray-800 pt-4 flex justify-between items-center'>
                  <div onClick={(e) => e.stopPropagation()}>
                    <SnippetActions id={data.id} isFavorite={data.is_favorite} />
                  </div>
                  <span className='text-xs text-gray-500 font-mono'>{formatDate(data.created_at)}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default SnippetsTable;