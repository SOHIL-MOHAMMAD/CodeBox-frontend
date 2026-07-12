'use client'
import React from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
const AddSnippets = () => {
  return (
    <motion.button 
    whileTap={{
      scale: 0.9,
    }}
    transition={{
      type : 'spring',
      stiffness : 220,
    }}
    className='flex items-center gap-2 bg-[#333533] hover:bg-[#242423] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm active:scale-95'>
      <Plus size={18} />
      <span>Add Snippet</span>
    </motion.button>
  );
};

export default AddSnippets;