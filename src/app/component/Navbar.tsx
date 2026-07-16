'use client'

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  const pathname = usePathname();

  const pages: Page[] = [
    { id: 1, title: 'Snippets', href: '/snippets', icon: <Files size={24} /> },
    { id: 2, title: 'Favorite', href: '/favorite', icon: <Star size={24} /> },
    { id: 3, title: 'Trash', href: '/trash', icon: <Trash2 size={24} /> },
  ];

  const listVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 }, 
    visible: { opacity: 1, x: 0 }
  };

  return (
    <nav
      className={`
        /* Mobile: Bottom Nav Bar */
        fixed bottom-0 left-0 w-full h-16 flex flex-row items-center justify-between px-6 z-50
        bg-white dark:bg-[#242423] border-t border-gray-200 dark:border-[#CFDBD5]/20
        
        /* Desktop: Side Nav Bar */
        md:top-0 md:bottom-auto md:h-screen md:flex-col md:justify-between md:py-4 md:px-0 md:border-t-0 md:border-r
        ${isExpanded ? 'md:w-52' : 'md:w-20'}
        
        transform transition-all duration-300 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] md:shadow-sm
      `}
    >
      <div className="flex-1 md:flex-none w-full md:w-auto">
        
        {/* Header Section (Hidden on Mobile) */}
        <div className='hidden md:flex justify-between items-center px-4 pb-4 border-b border-gray-200 dark:border-[#CFDBD5]/20 text-gray-800 dark:text-[#CFDBD5]'>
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
        <div className='md:mt-8 text-gray-700 dark:text-[#CFDBD5] md:px-3 w-full'>
          <motion.ul 
            variants={listVariants}
            initial='hidden'
            animate='visible'
            className='flex flex-row md:flex-col justify-between md:justify-start gap-2 md:gap-3 font-medium w-full'
          >
            {pages.map((p) => {
              const isActive = pathname === p.href;

              return (
                <motion.li variants={itemVariants} key={p.id} className="flex-1 md:flex-none flex justify-center md:justify-start">
                  <MotionLink
                    whileTap={{ scale: 0.95 }}
                    href={p.href}
                    title={!isExpanded ? p.title : ''}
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
                    
                    {/* Titles only show on Desktop when expanded */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: 'auto' }}
                          exit={{ opacity: 0, width: 0 }}
                          className="whitespace-nowrap hidden md:block"
                        >
                          {p.title}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </MotionLink>
                </motion.li>
              );
            })}
            
            {/* Mobile Settings Icon (Hidden on Desktop, shows in bottom nav) */}
            <li className="flex-1 flex justify-center md:hidden">
              <MotionLink
                whileTap={{ scale: 0.95 }}
                href="/settings"
                className={`
                  flex items-center gap-4 px-3 py-3 rounded-xl overflow-hidden
                  transform transition-all duration-200
                  ${pathname === '/settings' 
                    ? 'bg-blue-50 text-blue-600 dark:bg-white/10 dark:text-white' 
                    : 'hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                  }
                `}
              >
                <div className="min-w-[24px] flex justify-center"><Settings size={24} /></div>
              </MotionLink>
            </li>

          </motion.ul>
        </div>
      </div>

      {/* Settings Section (Desktop Footer - Hidden on Mobile) */}
      <div className='hidden md:block px-3 pt-4 border-t border-gray-200 dark:border-[#CFDBD5]/20 text-gray-700 dark:text-[#CFDBD5] font-medium'>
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