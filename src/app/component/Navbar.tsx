'use client'

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Added to track active route
import { PanelRightOpen, Settings, Files, Trash2, Star, PanelRightClose } from 'lucide-react';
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
  const pathname = usePathname(); // Get current URL path

  const pages: Page[] = [
    { id: 1, title: 'Snippets', href: '/snippets', icon: <Files size={24} /> },
    { id: 2, title: 'Favorite', href: '/favorite', icon: <Star size={24} /> },
    { id: 3, title: 'Trash', href: '/trash', icon: <Trash2 size={24} /> },
  ];

  const listVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 } // Slightly faster stagger
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 }, 
    visible: { opacity: 1, x: 0 }
  };

  return (
    <nav
      className={`
        ${isExpanded ? 'w-52' : 'w-20'} 
        z-50 h-screen fixed top-0 flex flex-col justify-between py-4
        bg-white dark:bg-[#242423] 
        border-r border-gray-200 dark:border-[#CFDBD5]/20
        transform transition-all duration-300 shadow-sm
      `}
    >
      <div>
        {/* Header Section */}
        <div className='flex justify-between items-center px-4 pb-4 border-b border-gray-200 dark:border-[#CFDBD5]/20 text-gray-800 dark:text-[#CFDBD5]'>
          <h1 className='text-xl font-extrabold flex items-center h-[40px]'>
            <AnimatePresence>
              {isExpanded && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="whitespace-nowrap overflow-hidden text-blue-600 dark:text-white"
                >
                  CodeBox
                </motion.span>
              )}
            </AnimatePresence>
          </h1>

          <motion.button
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3, type: 'spring', stiffness: 200 }}
            className='cursor-pointer flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300 transition-colors'
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? 'Collapse Sidebar' : 'Expand Sidebar'}
            title={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isExpanded ? <PanelRightOpen size={22} /> : <PanelRightClose size={22} />}
          </motion.button>
        </div>

        {/* Navigation Links */}
        <div className='mt-8 text-gray-700 dark:text-[#CFDBD5] px-3'>
          <motion.ul 
            variants={listVariants}
            initial='hidden'
            animate='visible'
            className='flex flex-col gap-3 font-medium'
          >
            {pages.map((p) => {
              const isActive = pathname === p.href; // Check if page is active

              return (
                <motion.li variants={itemVariants} key={p.id}>
                  <MotionLink
                    whileTap={{ scale: 0.95 }}
                    href={p.href}
                    title={!isExpanded ? p.title : ''} // Tooltip when collapsed
                    className={`
                      flex items-center gap-4 px-3 py-3 rounded-xl overflow-hidden
                      transform transition-all duration-200
                      ${isActive 
                        ? 'bg-blue-50 text-blue-600 dark:bg-white/10 dark:text-white' 
                        : 'hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                      }
                    `}
                  >
                    <div className="min-w-[24px] flex justify-center">{p.icon}</div>
                    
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
              );
            })}
          </motion.ul>
        </div>
      </div>

      {/* Settings Section (Footer) */}
      <div className='px-3 pt-4 border-t border-gray-200 dark:border-[#CFDBD5]/20 text-gray-700 dark:text-[#CFDBD5] font-medium'>
        <MotionLink 
          whileTap={{ scale: 0.95 }}
          href='/settings' 
          title={!isExpanded ? 'Settings' : ''}
          className={`
            flex items-center gap-4 px-3 py-3 rounded-xl overflow-hidden
            transform transition-all duration-200
            ${pathname === '/settings' 
              ? 'bg-blue-50 text-blue-600 dark:bg-white/10 dark:text-white' 
              : 'hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
            }
          `}
        >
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
        </MotionLink>
      </div>
    </nav>
  );
};

export default Navbar;