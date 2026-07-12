'use client'

import React from 'react';
import { Star, Trash } from 'lucide-react'; // Grouped imports

interface Snippet {
  id: number;
  action: string;
  language: string;
  date: string;
  description : string;
}

const SnippetsTable = () => {
  const fakeData: Snippet[] = [
    { id: 1, action: 'fetchAPI', language: 'JS', date: '20/11/2025', description : 'this code is for fetching data Now that our UI components are mostly built and looking polished, we need to bring them to life. Should we hook up the Search Bar so it filters this table, or would you rather add local state so that clicking the Star/Trash icons actually favorites or removes the row' },
    { id: 2, action: 'Infinite Scroll', language: 'TS', date: '10/01/2026', description : 'this code is for fetching Now that our UI components are mostly built and looking polished, we need to bring them to life. Should we hook up the Search Bar so it filters this table, or would you rather add local state so that clicking the Star/Trash icons actually favorites or removes the row data' },
    { id: 3, action: 'Todo list', language: 'TS', date: '19/08/2024', description : 'this code is for fetching data' },
    { id: 4, action: 'useScroll', language: 'JS', date: '29/07/2025', description : 'this code is for fetching data' },
    { id: 5, action: 'Merge sort', language: 'Python', date: '20/11/2025', description : 'this code is for fetching data' },
    { id: 6, action: 'Product serializer', language: 'Python', date: '20/11/2025', description : 'this code Now that our UI components are mostly built and looking polished, we need to bring them to life. Should we hook up the Search Bar so it filters this table, or would you rather add local state so that clicking the Star/Trash icons actually favorites or removes the row is for fetching data' },
    { id: 7, action: 'Circle animation', language: 'CSS', date: '20/11/2025', description : 'this code is for fetching data' },
    { id: 8, action: 'Image Gallery', language: 'JS', date: '20/11/2025' , description : 'this code is for fetching data'},
    { id: 9, action: 'Accordion', language: 'TS', date: '20/11/2025', description : 'this code is for fetching data' },
    { id: 10, action: 'Lambda function', language: 'Python', date: '20/11/2025' , description : 'this code Now that our UI components are mostly built and looking polished, we need to bring them to life. Should we hook up the Search Bar so it filters this table, or would you rather add local state so that clicking the Star/Trash icons actually favorites or removes the row is for fetching data' },
    { id: 11, action: 'Models in django', language: 'Python', date: '20/11/2025' , description : 'this code is for fetching data'},
    { id: 12, action: 'Pagination', language: 'JS', date: '20/11/2025', description : 'this code is for fetching data' },
    { id: 13, action: 'Models', language: 'JS', date: '20/11/2025', description : 'this code is for fetching data' },
    { id: 14, action: 'useCursor', language: 'JS', date: '20/11/2025' , description : 'this code is for fetching data Now that our UI components are mostly built and looking polished, we need to bring them to life. Should we hook up the Search Bar so it filters this table, or would you rather add local state so that clicking the Star/Trash icons actually favorites or removes the row'},
    { id: 15, action: 'useLocalStorage', language: 'JS', date: '20/11/2025' , description : 'this code is for fetching data' },
    { id: 16, action: 'Filter', language: 'Python', date: '20/11/2025' , description : 'this code is for fetching data' },
    { id: 17, action: 'JWT authentication', language: 'Python', date: '20/11/2025' , description : 'this code is for fetching data' },
    { id: 18, action: 'CRUD API', language: 'Python', date: '20/11/2025' , description : 'this code is for fetching data' },
    { id: 19, action: 'Scroll animation', language: 'TS', date: '20/11/2025' , description : 'this code is for fetching Now that our UI components are mostly built and looking polished, we need to bring them to life. Should we hook up the Search Bar so it filters this table, or would you rather add local state so that clicking the Star/Trash icons actually favorites or removes the rowdata' },
    { id: 20, action: 'Form validation', language: 'JS', date: '20/11/2025' , description : 'this code is for fetching data' },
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
<div className="p-8 w-full  mx-auto">
      
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#333533]">My Snippets</h2>
        <span className="text-sm font-medium bg-[#333533] text-white px-3 py-1 rounded-full shadow-sm">
          {fakeData.length} total
        </span>
      </div>

      {/* Grid Container */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
        {fakeData.map((data) => (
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
    </div>

  );
};

export default SnippetsTable;