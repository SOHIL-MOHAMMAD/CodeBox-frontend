import React from 'react';
import SearchBar from './Seachbar';
import AddSnippets from './Addsnippets';
import SnippetsTable from './SnippetsTable';

interface SnippetTemplateProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const SnippetTemplate = async ({ searchParams }: SnippetTemplateProps) => {
  // Data resolve kiya
  const resolvedParams = await searchParams;

  return (
    <div className='flex flex-col w-full min-h-screen'>
      
     
      <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
        
        {/* SearchBar Wrapper: Takes full width on mobile, flexible space on desktop */}
        <div className='w-full md:w-auto flex-1 max-w-3xl'>
          <SearchBar />
        </div>

        {/* AddSnippets Wrapper: Full width on mobile, shrinks to fit on desktop */}
        <div className='w-full md:w-auto flex justify-start md:justify-end shrink-0'>
          <AddSnippets />
        </div>
        
      </div>

    
      <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='w-full overflow-x-auto rounded-lg shadow-sm'>
          <SnippetsTable searchParams={resolvedParams} />
        </div>
      </div>
      
    </div>
  );
};

export default SnippetTemplate;