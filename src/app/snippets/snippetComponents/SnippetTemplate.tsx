'use client'
import React from 'react';
import SearchBar from './Seachbar';
import AddSnippets from './Addsnippets';
import SnippetsTable from './SnippetsTable';
import { AnimatePresence, motion} from 'motion/react';
const SnippetTemplate = () => {
  return (
    <AnimatePresence>
      <motion.div 
      initial={{
        opacity :0,
        y : 20
      }}
      transition={{
        duration : 0.5,
        type: 'spring',
        stiffness: 120
      }}
      whileInView={{
        opacity : 1,
        y:0
      }}
      

    className='flex flex-col w-full'>
     
      <div className='w-full max-w-7xl mx-auto px-8 pt-8 pb-2 flex flex-col sm:flex-row justify-between items-center gap-4'>
        <SearchBar />
        <AddSnippets />
      </div>

      <div className='w-full'>
        <SnippetsTable />
      </div>
    </motion.div>
    </AnimatePresence>
  );
};

export default SnippetTemplate;