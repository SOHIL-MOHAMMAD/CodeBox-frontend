import React from 'react';
import Link from 'next/link';
import FetchSnippet from '@/app/services/FetchSnippets'; 
import SnippetActions from './SnippetAction';
import SnippetControls from './SnippetControl';

const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

// 1. Props interface define karein searchParams ke liye
interface SnippetsTableProps {
  searchParams?: { [key: string]: string | string[] | undefined };
}

// 2. Props ko receive karein aur FetchSnippet ko bhejein
const SnippetsTable = async ({ searchParams }: SnippetsTableProps) => {
  
  // Ab URL me jo bhi filter hoga, wo seedha backend ko jayega! 
  const snippets = await FetchSnippet(searchParams);

  const getLanguageBadge = (lang: string) => {
    const lowerLang = lang?.toLowerCase() || '';
    switch (lowerLang) {
      case 'js':
      case 'javascript': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'ts':
      case 'typescript': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'python': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'css': return 'bg-pink-100 text-pink-800 border-pink-200';
      case 'html': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="p-8 w-full mx-auto">
      
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#333533]">My Snippets</h2>
        <span className="text-sm font-medium bg-[#333533] text-white px-3 py-1 rounded-full shadow-sm">
          {snippets.length} total
        </span>
      </div>

      <SnippetControls/>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
        {snippets.map((data) => (
          <Link 
            href={`/snippets/${data.id}`}
            key={data.id} 
            className='bg-white border border-[#CFDBD5] flex flex-col p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1'
          >
            
            <div className='flex justify-between items-start border-b border-gray-100 pb-3 mb-3'>
              <h3 className='text-xl font-bold text-gray-800 leading-tight pr-2'>{data.title}</h3>
              <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${getLanguageBadge(data.language)}`}>
                {data.language.toUpperCase()}
              </span>
            </div>

            <p className='text-base text-gray-600 font-light flex-grow mb-4 line-clamp-3'>
              {data.description}
            </p>

            <div className='border-t border-gray-100 flex justify-between items-center pt-3 mt-auto'>
              <SnippetActions id={data.id} isFavorite={data.is_favorite} />
              
              <div className='text-xs text-gray-400 font-medium'>
                {formatDate(data.created_at)}
              </div>
            </div>

          </Link>
        ))}
      </div>
    </div>
  );
};

export default SnippetsTable;