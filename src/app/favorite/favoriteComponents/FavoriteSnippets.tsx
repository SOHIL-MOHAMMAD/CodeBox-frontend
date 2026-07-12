'use client'
import React from 'react'
import { motion } from 'motion/react'
import { Star, Trash } from 'lucide-react'; 

interface Snippet {
  id: number;
  action: string;
  language: string;
  date: string;
  description : string;
}

const FavoriteSnippets = () => {

  const favoritesnippet : Snippet[] = [
     { id: 1, action: 'fetchAPI', language: 'JS', date: '20/11/2025', description : 'this code is for fetching data Now that our UI components are mostly built and looking polished, we need to bring them to life. Should we hook up the Search Bar so it filters this table, or would you rather add local state so that clicking the Heart/Trash icons actually favorites or removes the row' },
    { id: 2, action: 'Infinite Scroll', language: 'TS', date: '10/01/2026', description : 'this code is for fetching Now that our UI components are mostly built and looking polished, we need to bring them to life. Should we hook up the Search Bar so it filters this table, or would you rather add local state so that clicking the Heart/Trash icons actually favorites or removes the row data' },
    { id: 3, action: 'Todo list', language: 'TS', date: '19/08/2024', description : 'this code is for fetching data' },
    { id: 4, action: 'useScroll', language: 'JS', date: '29/07/2025', description : 'this code is for fetching data' },
    { id: 5, action: 'Merge sort', language: 'Python', date: '20/11/2025', description : 'this code is for fetching data' },
    { id: 6, action: 'Product serializer', language: 'Python', date: '20/11/2025', description : 'this code Now that our UI components are mostly built and looking polished, we need to bring them to life. Should we hook up the Search Bar so it filters this table, or would you rather add local state so that clicking the Heart/Trash icons actually favorites or removes the row is for fetching data' },
    { id: 7, action: 'Circle animation', language: 'CSS', date: '20/11/2025', description : 'this code is for fetching data' },
  ];

   const getLanguageBadge = (lang: string) => {
    const lowerLang = lang.toLowerCase();
    switch (lowerLang) {
      case 'js': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'ts': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'python': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'css': return 'bg-pink-100 text-pink-800 border-pink-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  
  return (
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
    className='px-8 '>
      <h2 className='md:text-2xl py-4 font-bold text-xl'>My Favotire Snippets</h2>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-10 xl:grid-cols-4 gap-6'>
              {favoritesnippet.map((data) => (
                <div 
                  key={data.id} 
                  // Upgraded card styling: rounded-2xl, softer border, and a hover shadow
                  className='bg-white border border-[#CFDBD5] flex flex-col p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200'
                >
                  
                  {/* Card Header */}
                  <div className='flex justify-between items-start border-b border-gray-100 pb-3 mb-3'>
                    <h3 className='text-xl font-bold text-gray-800 leading-tight pr-2'>{data.action}</h3>
                    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${getLanguageBadge(data.language)}`}>
                      {data.language.toUpperCase()}
                    </span>
                  </div>
      
                  {/* Card Body */}
                  <p className='text-base text-gray-600 font-light flex-grow mb-4'>
                    {data.description}
                  </p>
      
                  {/* Card Footer */}
                  <div className='border-t border-gray-100 flex justify-between items-center pt-3 mt-auto'>
                    <div className='flex gap-2'>
                      <button 
                        className="text-gray-400 hover:text-pink-500 transition-colors p-1.5 rounded-full hover:bg-pink-50"
                        aria-label="Favorite"
                      >
                        <Star size={18} />
                      </button>
                      <button 
                        className="text-gray-400 hover:text-red-500 transition-colors p-1.5 rounded-full hover:bg-red-50"
                        aria-label="Delete"
                      >
                        <Trash size={18} />
                      </button>
                    </div>
                    <div className='text-xs text-gray-400 font-medium'>
                      {data.date}
                    </div>
                  </div>
      
                </div>
              ))}
            </div>
    </motion.div>
  )
}

export default FavoriteSnippets
