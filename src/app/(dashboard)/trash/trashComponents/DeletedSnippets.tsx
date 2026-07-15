'use client'

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // Using framer-motion consistently
import { RefreshCcw, Trash2, AlertCircle } from 'lucide-react';
import axios from 'axios';


interface Snippet {
  id: number;
  title: string;
  language: string;
  created_at: string;
  description: string;
  is_trashed: boolean;
}

const DeletedSnippets = () => {
  const [trashedSnippets, setTrashedSnippets] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrashedSnippets = async () => {
      try {
        // FIX 1: Added withCredentials: true
        const response = await axios.get('/api/snippets/?is_trash=true', {
          withCredentials: true 
        });
        
        // Defensive check to ensure data is an array
        const fetchedData = response.data;
        if (Array.isArray(fetchedData)) {
            setTrashedSnippets(fetchedData);
        } else if (fetchedData.results && Array.isArray(fetchedData.results)){
            setTrashedSnippets(fetchedData.results);
        } else {
            setTrashedSnippets([]);
        }

      } catch (error) {
        console.error("Error fetching trashed snippets:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrashedSnippets();
  }, []);
  
  const handleRestore = async (id: number) => {
    // Optimistic Update
    const previousSnippets = [...trashedSnippets];
    setTrashedSnippets((prev) => prev.filter(snippet => snippet.id !== id));

    try {
      // FIX 2: Added withCredentials: true
      await axios.patch(`/api/snippets/${id}/`, {
        is_trash: false 
      }, {
        withCredentials: true
      });
      
    } catch (error) {
      console.error("Error restoring snippet:", error);
      alert("Failed to restore snippet.");
      // Rollback on failure
      setTrashedSnippets(previousSnippets);
    }
  };

  const handlePermanentDelete = async (id: number) => {
    const confirmDelete = window.confirm("Are you completely sure? This action cannot be undone.");
    if (!confirmDelete) return;

    // Optimistic Update
    const previousSnippets = [...trashedSnippets];
    setTrashedSnippets((prev) => prev.filter(snippet => snippet.id !== id));

    try {
      // FIX 3: Added withCredentials: true
      await axios.delete(`/api/snippets/${id}/`, {
         withCredentials: true
      });
      
    } catch (error) {
      console.error("Error deleting snippet permanently:", error);
      alert("Failed to delete snippet permanently.");
       // Rollback on failure
       setTrashedSnippets(previousSnippets);
    }
  };


  const getLanguageBadge = (lang: string) => {
    const lowerLang = lang?.toLowerCase() || '';
    switch (lowerLang) {
      case 'js': case 'javascript': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'ts': case 'typescript': return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300';
      case 'python': return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300';
      case 'css': return 'bg-pink-100 text-pink-800 border-pink-200 dark:bg-pink-900/30 dark:text-pink-300';
      case 'html': return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="p-8 w-full mx-auto"
    >
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between border-b border-[#CFDBD5]/50 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-[#333533] dark:text-white flex items-center gap-3">
            <Trash2 className="text-red-500" size={28} />
            Trash
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
            Items in trash will be permanently deleted after 30 days.
          </p>
        </div>
        <span className="mt-3 md:mt-0 text-sm font-medium bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 px-3 py-1 rounded-full shadow-sm w-fit">
          {trashedSnippets.length} items
        </span>
      </div>

      {loading ? (
         <div className="flex gap-2 justify-center py-10 items-center text-gray-500">
           <div className="w-6 h-6 rounded-full border-2 border-gray-500 border-t-transparent animate-spin"></div>
           <p>Loading trash...</p>
         </div>
      ) : trashedSnippets.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400 dark:text-gray-500">
          <AlertCircle size={48} className="mb-4 opacity-50" />
          <p className="text-xl">Your trash is empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {trashedSnippets.map((data) => (
              <motion.div
                key={data.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                layout // Smooth transition when siblings are removed
                className="bg-white dark:bg-[#242423] border border-[#CFDBD5] dark:border-gray-700 flex flex-col p-5 rounded-2xl shadow-sm relative group overflow-hidden"
              >
                {/* Header (Title & Badge) */}
                <div className="flex justify-between items-start pb-3 mb-3 border-b border-gray-100 dark:border-gray-700/50">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 truncate pr-2">
                    {data.title}
                  </h3>
                  <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border whitespace-nowrap ${getLanguageBadge(data.language)}`}>
                    {data.language.toUpperCase()}
                  </span>
                </div>

                {/* Description */}
                <p className="text-base text-gray-600 dark:text-gray-400 font-light flex-grow mb-4 line-clamp-3">
                  {data.description || "No description provided."}
                </p>

                {/* Footer (Actions & Date) */}
                <div className="border-t border-gray-100 dark:border-gray-700/50 flex justify-between items-center pt-3 mt-auto">
                  <div className="flex gap-2">
                    {/* Restore Button */}
                    <button
                      onClick={() => handleRestore(data.id)}
                      className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/30 transition-colors flex items-center justify-center"
                      title="Restore Snippet"
                    >
                      <RefreshCcw size={18} />
                    </button>

                    {/* Permanent Delete Button */}
                    <button
                      onClick={() => handlePermanentDelete(data.id)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center"
                      title="Delete Permanently"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  
                  <div className="text-xs text-gray-400 font-medium">
                    {new Date(data.created_at).toLocaleDateString('en-US', {
                      year: 'numeric', month: 'short', day: 'numeric'
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
};

export default DeletedSnippets;