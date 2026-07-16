'use client'

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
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
        const response = await axios.get('/api/snippets/?is_trash=true', {
          withCredentials: true 
        });
        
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
    const previousSnippets = [...trashedSnippets];
    setTrashedSnippets((prev) => prev.filter(snippet => snippet.id !== id));

    try {
      await axios.patch(`/api/snippets/${id}/`, {
        is_trash: false 
      }, {
        withCredentials: true
      });
      
    } catch (error) {
      console.error("Error restoring snippet:", error);
      alert("Failed to restore snippet.");
      setTrashedSnippets(previousSnippets);
    }
  };

  const handlePermanentDelete = async (id: number) => {
    const confirmDelete = window.confirm("Are you completely sure? This action cannot be undone.");
    if (!confirmDelete) return;

    const previousSnippets = [...trashedSnippets];
    setTrashedSnippets((prev) => prev.filter(snippet => snippet.id !== id));

    try {
      await axios.delete(`/api/snippets/${id}/`, {
         withCredentials: true
      });
      
    } catch (error) {
      console.error("Error deleting snippet permanently:", error);
      alert("Failed to delete snippet permanently.");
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
      className="p-4 sm:p-6 lg:p-8 w-full mx-auto"
    >
      {/* Header Section */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between border-b border-[#CFDBD5]/50 pb-4 gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#333533] dark:text-white flex items-center gap-2 sm:gap-3">
            <Trash2 className="text-red-500 w-6 h-6 sm:w-7 sm:h-7" />
            Trash
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1.5 text-xs sm:text-sm">
            Items in trash will be permanently deleted after 30 days.
          </p>
        </div>
        <span className="text-xs sm:text-sm font-medium bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 px-3 py-1.5 rounded-full shadow-sm w-fit self-start md:self-auto">
          {trashedSnippets.length} items
        </span>
      </div>

      {/* Loading State */}
      {loading ? (
         <div className="flex gap-3 justify-center py-12 items-center text-gray-500">
           <div className="w-6 h-6 rounded-full border-2 border-gray-500 border-t-transparent animate-spin"></div>
           <p className="text-sm sm:text-base">Loading trash...</p>
         </div>
      ) : trashedSnippets.length === 0 ? (
        
  
        <div className="flex flex-col items-center justify-center py-16 sm:py-20 text-gray-400 dark:text-gray-500 text-center px-4">
          <AlertCircle className="mb-4 opacity-50 w-10 h-10 sm:w-12 sm:h-12" />
          <p className="text-lg sm:text-xl font-medium">Your trash is empty.</p>
        </div>
      ) : (
        

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          <AnimatePresence>
            {trashedSnippets.map((data) => (
              <motion.div
                key={data.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                layout 
                className="bg-white dark:bg-[#242423] border border-[#CFDBD5] dark:border-gray-700 flex flex-col p-4 sm:p-5 rounded-2xl shadow-sm relative group overflow-hidden"
              >
                {/* Card Header */}
                <div className="flex justify-between items-start pb-3 mb-3 border-b border-gray-100 dark:border-gray-700/50 gap-3">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-200 truncate flex-1">
                    {data.title}
                  </h3>
                  <span className={`px-2 py-1 rounded-md text-[10px] sm:text-xs font-semibold border whitespace-nowrap shrink-0 ${getLanguageBadge(data.language)}`}>
                    {data.language.toUpperCase()}
                  </span>
                </div>

                {/* Card Description */}
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 font-light flex-grow mb-4 line-clamp-3">
                  {data.description || "No description provided."}
                </p>

                {/* Card Footer */}
                <div className="border-t border-gray-100 dark:border-gray-700/50 flex justify-between items-center pt-3 mt-auto">
                  <div className="flex gap-2 sm:gap-3">
                    <button
                      onClick={() => handleRestore(data.id)}
                      className="p-1.5 sm:p-2 rounded-lg text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/30 transition-colors flex items-center justify-center"
                      title="Restore Snippet"
                    >
                      <RefreshCcw size={18} className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>

                    <button
                      onClick={() => handlePermanentDelete(data.id)}
                      className="p-1.5 sm:p-2 rounded-lg text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center"
                      title="Delete Permanently"
                    >
                      <Trash2 size={18} className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                  
                  <div className="text-[10px] sm:text-xs text-gray-400 font-medium">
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