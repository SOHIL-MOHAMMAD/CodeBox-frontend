'use client'
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // ya 'motion/react' jo aap use kar rahe ho
import { Star } from 'lucide-react';
import Link from 'next/link';

interface Snippet {
  id: number;
  title: string;
  language: string;
  created_at: string;
  description: string;
  is_favorite: boolean;
}

const FavoriteSnippets = () => {
  const [favorites, setFavorites] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await fetch('/api/snippets/?is_favorite=true', {
          method: 'GET',
          credentials: 'include' // Proxy ke liye zaroori
        });
        const data = await res.json();
        
        // DRF Pagination ya normal array handle karne ke liye safe check
        if (Array.isArray(data)) {
          setFavorites(data);
        } else if (data.results && Array.isArray(data.results)) {
          setFavorites(data.results);
        } else {
          setFavorites([]);
        }
      } catch (error) {
        console.error("Error fetching favorites:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  const removeFromFavorites = async (e: React.MouseEvent, id: number) => {
    e.preventDefault(); // IMPORTANT: Link par redirect hone se rokega
    e.stopPropagation();

    // 1. Optimistic Update (UI se turant hatao taaki fast feel ho)
    const previousFavorites = [...favorites];
    setFavorites(favorites.filter(snippet => snippet.id !== id));

    try {
      // 2. Background mein API call karo
      const res = await fetch(`/api/snippets/${id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_favorite: false }),
        credentials: 'include'
      });

      if (!res.ok) throw new Error("Failed to remove from favorites");
    } catch (error) {
      console.error("Error removing from favorites:", error);
      // Agar API fail ho jaye, toh wapas UI mein dikha do
      setFavorites(previousFavorites);
    }
  };

  const getLanguageBadge = (lang: string) => {
    const lowerLang = lang?.toLowerCase() || '';
    switch (lowerLang) {
      case 'js': case 'javascript': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'ts': case 'typescript': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'python': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'css': return 'bg-pink-100 text-pink-800 border-pink-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className='px-8'
    >
      <h2 className='md:text-2xl py-4 font-bold text-xl'>My Favorite Snippets</h2>

      {loading ? (
        <div className="flex gap-2 items-center text-gray-500">
          <div className="w-4 h-4 rounded-full border-2 border-gray-500 border-t-transparent animate-spin"></div>
          <p>Loading favorites...</p>
        </div>
      ) : (!Array.isArray(favorites) || favorites.length === 0) ? (
        <p className="text-gray-500">No favorite snippets yet.</p>
      ) : (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {/* AnimatePresence element ko DOM se remove hone par animate karta hai */}
          <AnimatePresence>
            {favorites.map((data) => (
              <motion.div
                key={data.id}
                layout // List update hone par baaki cards smoothly apni jagah lenge
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }} // Exit Animation!
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <Link 
                  href={`/favorite/${data.id}`}
                  className='bg-[#1E1E24] hover:bg-gray-800 border border-gray-800 hover:border-gray-700 flex flex-col p-5 rounded-2xl shadow-sm transition-colors h-full'
                >
                  <div className='flex justify-between items-start pb-3 mb-3'>
                    <h3 className='text-xl font-bold text-gray-100'>{data.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-semibold border ${getLanguageBadge(data.language)}`}>
                      {data.language.toUpperCase()}
                    </span>
                  </div>

                  <p className='text-base text-gray-400 flex-grow mb-4 line-clamp-3'>
                    {data.description}
                  </p>

                  <div className='flex justify-between items-center pt-3 mt-auto border-t border-gray-800'>
                    <div className='flex gap-2'>
                      {/* Remove Button */}
                      <button 
                        onClick={(e) => removeFromFavorites(e, data.id)}
                        className="text-yellow-500 p-1.5 rounded-full hover:bg-gray-700 transition-colors"
                        title="Remove from favorites"
                      >
                        <Star size={18} fill="currentColor" />
                      </button>
                    </div>
                    <div className='text-xs text-gray-500 font-mono'>
                      {new Date(data.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
};

export default FavoriteSnippets;