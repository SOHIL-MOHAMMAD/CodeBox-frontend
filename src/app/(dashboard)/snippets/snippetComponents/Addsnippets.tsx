"use client";

import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

// 1. DYNAMIC IMPORT FIX: Prevents the Monaco "Canceled" SSR error
const Editor = dynamic(() => import('@monaco-editor/react'), { 
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full text-gray-500 animate-pulse bg-gray-800/20">
      Loading Editor...
    </div>
  ) 
});

interface AddSnippetsProps {
  onSnippetAdded?: () => void;
}

interface SnippetFormData {
  title: string;
  description: string;
  language: string;
  code: string;
}

const AddSnippets: React.FC<AddSnippetsProps> = ({ onSnippetAdded }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  
  const [formData, setFormData] = useState<SnippetFormData>({
    title: '',
    description: '',
    language: 'javascript',
    code: ''
  });
  
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditorChange = (value: string | undefined) => {
    setFormData({ ...formData, code: value || '' });
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault(); 
      const trimmedTag = tagInput.trim().toLowerCase();
      if (trimmedTag && !tags.includes(trimmedTag)) {
        setTags([...tags, trimmedTag]);
      }
      setTagInput(''); 
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = { ...formData, tags: tags };

      const res = await fetch('/api/snippets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        credentials: 'include' // <--- YEH LINE ADD KI HAI (Most Important!)
      });

      if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(errorData.error || "Failed to save snippet");
      }
      
      setFormData({ title: '', description: '', language: 'javascript', code: '' });
      setTags([]);
      setIsOpen(false);
      
      if (onSnippetAdded) onSnippetAdded(); 
      
    } catch (error) {
      console.error("Error saving snippet:", error);
      alert("Failed to save snippet. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='relative w-full sm:w-auto'>
      {/* Button takes full width on mobile, auto on desktop */}
      <motion.button 
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className='w-full sm:w-auto flex items-center justify-center gap-2 bg-[#CFDBD5] hover:bg-white text-gray-900 px-5 py-2.5 rounded-xl sm:rounded-full text-sm font-bold transition-all shadow-lg'
      >
        <Plus size={18} />
        <span>Add Snippet</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Responsive Modal Container: Adjusted padding and max-height for mobile */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className='relative w-full max-w-2xl bg-[#1E1E24] border border-gray-800 p-5 sm:p-8 rounded-2xl shadow-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto'
            > 
              <div className='flex justify-between items-center mb-5 sm:mb-6'>
                <h1 className='text-xl sm:text-2xl font-bold text-gray-100'>New Snippet</h1>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="hover:bg-gray-800 text-gray-400 hover:text-white p-2 rounded-full transition-colors"
                >
                  <X size={22} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className='flex flex-col gap-4 sm:gap-5'>
                <input 
                  type="text" name="title" value={formData.title} onChange={handleChange}
                  placeholder='Snippet Title' 
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-[#CFDBD5] outline-none text-sm sm:text-base"
                  required
                />
                
                <textarea 
                  name="description" value={formData.description} onChange={handleChange}
                  placeholder='Description' 
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-[#CFDBD5] outline-none h-20 sm:h-24 text-sm sm:text-base"
                />

                <select 
                  name="language" 
                  value={formData.language} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-[#CFDBD5] outline-none text-sm sm:text-base"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="typescript">TypeScript</option>
                  <option value="python">Python</option>
                  <option value="css">CSS</option>
                  <option value="html">HTML</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                </select>

                <div className='flex flex-wrap gap-2 items-center bg-gray-800/30 p-2 rounded-lg border border-gray-700/50'>
                  {tags.map((tag) => (
                    <span key={tag} className="flex items-center gap-1 bg-gray-700 text-[#CFDBD5] px-2.5 py-1 rounded-md text-xs font-mono">
                      #{tag}
                      <button type="button" onClick={() => removeTag(tag)} className="hover:text-red-400"><X size={12} /></button>
                    </span>
                  ))}
                  <input 
                    type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown} placeholder="Add tags & press enter..."
                    className="bg-transparent outline-none text-gray-200 flex-1 min-w-[150px] text-sm px-2 py-1"
                  />
                </div>

                {/* Responsive Editor Height */}
                <div className='h-[200px] sm:h-[300px] border border-gray-700 rounded-lg overflow-hidden'>
                  <Editor
                    height="100%"
                    language={formData.language} 
                    theme="vs-dark"
                    value={formData.code}
                    onChange={handleEditorChange}
                    options={{ minimap: { enabled: false }, fontSize: 14 }}
                  />
                </div>

                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  type="submit" 
                  className="bg-[#CFDBD5] text-gray-900 font-bold py-3 sm:py-3.5 rounded-lg hover:bg-white transition-colors mt-2 disabled:opacity-70"
                >
                  {isSubmitting ? 'Saving...' : 'Save Snippet'}
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AddSnippets;