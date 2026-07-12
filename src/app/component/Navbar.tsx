'use client'

import React, { useState } from 'react';
import Link from 'next/link';
import { Info, PanelRightOpen, Settings, Files, Trash2, Star, PanelRightClose } from 'lucide-react';
// 1. Added AnimatePresence
import { motion, Variants, AnimatePresence } from 'framer-motion';

interface Page {
  id: number;
  title: string;
  href: string;
  icon: React.ReactNode; 
}

const MotionLink = motion.create(Link);

const Navbar = () => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const pages: Page[] = [
    { id: 1, title: 'Snippets', href: '/', icon: <Files size={25} /> },
    { id: 2, title: 'Favorite', href: '/favorite', icon: <Star size={25} /> },
    { id: 3, title: 'Trash', href: '/trash', icon: <Trash2 size={25} /> },
  ];

  // 2. Fixed naming convention
  const listVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15 // Sped up slightly for snappier feel
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 }, // Slide from left instead of bottom for sidebars
    visible: { opacity: 1, x: 0 }
  };

  return (
    <nav
      className={`bg-[#333533] ${isExpanded ? 'w-52' : 'w-20'} z-50 h-screen transform transition-all duration-300 flex flex-col justify-between py-2 fixed top-0`}
    >
      <div>
        <div className='flex justify-between items-center border-[#CFDBD5]/50 border-b-2 px-3 py-3 text-center text-[#CFDBD5]'>
          <h1 className='md:text-3xl text-xl font-bold flex items-center h-[40px]'>
         
            <AnimatePresence>
              {isExpanded && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="whitespace-nowrap overflow-hidden"
                >
                  CodeBox
                </motion.span>
              )}
            </AnimatePresence>
          </h1>

          <motion.button
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 120 }}
            className='cursor-pointer flex items-center justify-center p-1 min-w-[32px]'
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? 'Collapse Sidebar' : 'Expand Sidebar'} 
          >
            {isExpanded ? <PanelRightOpen /> : <PanelRightClose />}
          </motion.button>
        </div>

        <div className='mt-10 text-[#CFDBD5]'>
          <motion.ul 
            variants={listVariants}
            initial='hidden'
            animate='visible'
            className='flex flex-col gap-5 md:text-xl text-sm'
          >
            {pages.map((p) => (
              <motion.li 
                variants={itemVariants}
                key={p.id} 
                className='px-2 cursor-pointer'
              >
                <MotionLink
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.7, type: 'spring', stiffness: 120, damping: 10 }}
                  href={p.href}
                  className='flex items-center gap-5 px-4 py-3 rounded-3xl hover:bg-white hover:text-black transform transition-colors duration-200 overflow-hidden'
                >
                  <div className="min-w-[25px] flex justify-center">{p.icon}</div>
                  
             
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="whitespace-nowrap"
                      >
                        {p.title}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </MotionLink>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      <div className='flex flex-col border-[#CFDBD5]/50 py-3 text-[#CFDBD5] font-extrabold tracking-wide gap-5 px-4 border-t-2'>
        <Link href='/help' className='flex items-center gap-5 px-2 hover:text-white transition-colors overflow-hidden'>
          <div className="min-w-[24px] flex justify-center"><Info size={24}/></div>
          <AnimatePresence>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="whitespace-nowrap"
              >
                Help
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        <Link href='/settings' className='flex items-center gap-5 px-2 hover:text-white transition-colors overflow-hidden'>
          <div className="min-w-[24px] flex justify-center"><Settings size={24}/></div>
          <AnimatePresence>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="whitespace-nowrap"
              >
                Settings
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;