'use client'
import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Editor from '@monaco-editor/react';
import axios from 'axios';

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
    try {
      const payload = {
        ...formData,
        tags: tags
      };

      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'}/api/snippets/`, payload);
      console.log('Snippet Saved:', response.data);
      
      setFormData({ title: '', description: '', language: 'javascript', code: '' });
      setTags([]);
      setTagInput('');
      setIsOpen(false);
      
      if (onSnippetAdded) onSnippetAdded(); 
      
    } catch (error) {
      console.error("Error saving snippet:", error);
    }
  };

  return (
    <div className='relative'>
      {/* Trigger Button */}
      <motion.button 
        whileTap={{ scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 220 }}
        onClick={() => setIsOpen(true)}
        className='flex items-center gap-2 bg-[#333533] hover:bg-[#242423] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm active:scale-95'
      >
        <Plus size={18} />
        <span>Add Snippet</span>
      </motion.button>

      {/* AnimatePresence ensures exit animations work when isOpen becomes false */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            
            {/* Background Overlay with Blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Centered Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className='relative w-full max-w-3xl max-h-[90vh] bg-white text-black p-8 rounded-2xl shadow-2xl overflow-y-auto'
            > 
              
              <div className='flex justify-between items-center mb-6'>
                <h1 className='text-3xl font-semibold'>Add Snippet</h1>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="hover:bg-gray-200 text-gray-600 hover:text-black p-2 rounded-full transition-colors"
                >
                  <X size={25} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
                
                <div className='flex flex-col gap-1'>
                  <label className="text-sm font-medium text-gray-800">Title</label>
                  <input 
                    type="text" 
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder='e.g., Infinite Scroll React' 
                    className="bg-gray-50 border border-gray-300 focus:border-gray-900 rounded p-2.5 outline-none text-black transition-colors"
                    required
                  />
                </div>

                <div className='flex flex-col gap-1'>
                  <label className="text-sm font-medium text-gray-800">Description</label>
                  <textarea 
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder='What does this code do?' 
                    className="bg-gray-50 border border-gray-300 focus:border-gray-900 rounded p-2.5 outline-none text-black min-h-[80px] transition-colors"
                  />
                </div>

                <div className='flex flex-col gap-1'>
                  <label className="text-sm font-medium text-gray-800">Language</label>
                  <select 
                    name="language" 
                    value={formData.language} 
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 focus:border-gray-900 rounded p-2.5 outline-none text-black transition-colors"
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="python">Python</option>
                    <option value="css">CSS</option>
                    <option value="html">HTML</option>
                  </select>
                </div>

                <div className='flex flex-col gap-1'>
                  <label className="text-sm font-medium text-gray-800">Tags (Press Enter to add)</label>
                  <div className="flex flex-wrap items-center gap-2 bg-gray-50 border border-gray-300 focus-within:border-gray-900 rounded p-2.5 transition-colors">
                    
                    {tags.map((tag, index) => (
                      <span 
                        key={index} 
                        className="flex items-center gap-1 bg-gray-800 text-gray-100 px-2.5 py-1 rounded-md text-xs font-mono"
                      >
                        #{tag}
                        <button 
                          type="button" 
                          onClick={() => removeTag(tag)} 
                          className="hover:text-red-400 focus:outline-none ml-1 transition-colors"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                    
                    <input 
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={handleTagKeyDown}
                      placeholder={tags.length === 0 ? "Add tags like 'api', 'react'..." : ""}
                      className="bg-transparent outline-none text-black flex-1 min-w-[150px] text-sm placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div className='flex flex-col gap-1 h-[300px] mt-2 border border-gray-300 rounded overflow-hidden'>
                  <Editor
                    height="100%"
                    language={formData.language} 
                    theme="vs-light"
                    value={formData.code}
                    onChange={handleEditorChange}
                    options={{
                      minimap: { enabled: false },
                      fontSize: 14,
                      padding: { top: 16 },
                    }}
                  />
                </div>

                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit" 
                  className="mt-4 bg-gray-900 hover:bg-gray-800 text-white py-3.5 rounded-lg font-medium transition-colors shadow-md"
                >
                  Save Snippet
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