'use client'
import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Star, Trash } from 'lucide-react';
import axios from 'axios';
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
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'}/api/snippets/?is_favorite=true`
      );
      setFavorites(response.data);
    } catch (error) {
      console.error("Error fetching favorites:", error);
    } finally {
      setLoading(false);
    }
  };

 
  const removeFromFavorites = async (id: number) => {
    try {
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'}/api/snippets/${id}/`, {
        is_favorite: false
      });
      
      // UI se turant hatane ke liye local state update karo
      setFavorites(favorites.filter(snippet => snippet.id !== id));
    } catch (error) {
      console.error("Error removing from favorites:", error);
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
      whileInView={{ opacity: 1, y: 0 }}
      className='px-8'
    >
      <h2 className='md:text-2xl py-4 font-bold text-xl'>My Favorite Snippets</h2>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : favorites.length === 0 ? (
        <p className="text-gray-500">No favorite snippets yet.</p>
      ) : (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {favorites.map((data) => (
            <Link 
            href={`/favorite/${data.id}`}
            key={data.id} className='bg-white border flex flex-col p-5 rounded-2xl shadow-sm'>
              <div className='flex justify-between items-start  pb-3 mb-3'>
                <h3 className='text-xl font-bold text-gray-800'>{data.title}</h3>
                <span className={`px-2 py-1 rounded text-xs font-semibold border ${getLanguageBadge(data.language)}`}>
                  {data.language.toUpperCase()}
                </span>
              </div>

              <p className='text-base text-gray-600 flex-grow mb-4 line-clamp-3'>
                {data.description}
              </p>

              <div className=' flex justify-between items-center pt-3 mt-auto'>
                <div className='flex gap-2'>
                  {/* Remove Button */}
                  <button 
                    onClick={() => removeFromFavorites(data.id)}
                    className="text-pink-500 p-1.5 rounded-full hover:bg-pink-50 transition-colors"
                    title="Remove from favorites"
                  >
                    <Star size={18} fill="currentColor" />
                  </button>
                </div>
                <div className='text-xs text-gray-400'>
                  {new Date(data.created_at).toLocaleDateString()}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default FavoriteSnippets;