'use client'
import React, { useState } from 'react';
import { Star, Trash } from 'lucide-react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

interface SnippetActionsProps {
  id: number;
  isFavorite: boolean;
}

export default function SnippetActions({ id, isFavorite }: SnippetActionsProps) {
  const router = useRouter();
  // UI ko turant update dikhane ke liye local state
  const [loading, setLoading] = useState(false);

  const handleActionClick = (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation();
  };

  const toggleFavorite = async (e: React.MouseEvent) => {
    handleActionClick(e);
    if (loading) return;

    try {
      setLoading(true);
      // Django backend ko PATCH request bhej kar sirf is_favorite toggle kar rahe hain
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'}/api/snippets/${id}/`, {
        is_favorite: !isFavorite
      });
      
      // Background mein Server Component ko re-fetch karne ke liye trigger
      router.refresh();
    } catch (error) {
      console.error("Error updating favorite status:", error);
    } finally {
      setLoading(false);
    }
  };

  const moveToTrash = async (e: React.MouseEvent) => {
    handleActionClick(e);
    if (loading) return;

    // Real-world apps me delete karne se pehle confirmation accha rehta hai
    const confirmDelete = window.confirm("Are you sure you want to move this to trash?");
    if (!confirmDelete) return;

    try {
      setLoading(true);
      await axios.patch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'}/api/snippets/${id}/`, {
        is_trash: true
      });
      
      router.refresh();
    } catch (error) {
      console.error("Error moving to trash:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex gap-2'>
      <button 
        onClick={toggleFavorite}
        disabled={loading}
        className={`transition-colors p-1.5 rounded-full ${
          isFavorite 
            ? 'text-pink-500 bg-pink-50 hover:bg-pink-100' 
            : 'text-gray-400 hover:text-pink-500 hover:bg-pink-50'
        } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        aria-label="Favorite"
      >
        <Star size={18} fill={isFavorite ? "currentColor" : "none"} />
      </button>
      
      <button 
        onClick={moveToTrash}
        disabled={loading}
        className={`text-gray-400 hover:text-red-500 transition-colors p-1.5 rounded-full hover:bg-red-50 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        aria-label="Delete"
      >
        <Trash size={18} />
      </button>
    </div>
  );
}