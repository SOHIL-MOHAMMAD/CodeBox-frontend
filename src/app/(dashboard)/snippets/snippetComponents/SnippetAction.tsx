"use client";

import React, { useState } from 'react';
import { Star, Trash } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SnippetActionsProps {
  id: number;
  isFavorite: boolean;
}

export default function SnippetActions({ id, isFavorite }: SnippetActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [optimisticFavorite, setOptimisticFavorite] = useState(isFavorite);
  const [isDeleted, setIsDeleted] = useState(false);

  const handleActionClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Parent Link (Snippet Card) ko trigger hone se roko
  };

  const toggleFavorite = async (e: React.MouseEvent) => {
    handleActionClick(e);
    if (loading) return;

    // 1. Optimistic Update
    const previousState = optimisticFavorite;
    setOptimisticFavorite(!previousState);

    try {
      setLoading(true);
      const res = await fetch(`/api/snippets/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_favorite: !previousState })
      });

      if (!res.ok) throw new Error("Update failed");
      router.refresh(); // Data sync rakhne ke liye
    } catch (error) {
      console.error("Error updating favorite:", error);
      setOptimisticFavorite(previousState); // Error par rollback
    } finally {
      setLoading(false);
    }
  };

  const moveToTrash = async (e: React.MouseEvent) => {
    handleActionClick(e);
    if (loading) return;

    if (!window.confirm("Move to trash?")) return;

    const previousState = isDeleted;
    setIsDeleted(true);

    try {
      setLoading(true);
      const res = await fetch(`/api/snippets/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_trash: true })
      });

      if (!res.ok) throw new Error("Trash failed");
      router.refresh();
    } catch (error) {
      console.error("Error moving to trash:", error);
      setIsDeleted(previousState);
    } finally {
      setLoading(false);
    }
  };

  if (isDeleted) return null;

  return (
    <div className='flex gap-2'>
      <button 
        onClick={toggleFavorite}
        disabled={loading}
        className={`transition-all duration-200 p-1.5 rounded-full ${
          optimisticFavorite 
            ? 'text-pink-500 bg-pink-500/10' 
            : 'text-gray-400 hover:text-pink-500 hover:bg-gray-800'
        }`}
        aria-label="Favorite"
      >
        <Star size={18} fill={optimisticFavorite ? "currentColor" : "none"} />
      </button>
      
      <button 
        onClick={moveToTrash}
        disabled={loading}
        className="text-gray-400 hover:text-red-500 hover:bg-gray-800 transition-all duration-200 p-1.5 rounded-full"
        aria-label="Delete"
      >
        <Trash size={18} />
      </button>
    </div>
  );
}