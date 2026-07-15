import React from 'react';
import SearchBar from './Seachbar';
import AddSnippets from './Addsnippets';
import SnippetsTable from './SnippetsTable';


interface SnippetTemplateProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

// 2. Component ko async banaya taaki promise ko await kiya ja sake
const SnippetTemplate = async ({ searchParams }: SnippetTemplateProps) => {
  
  // 3. Data resolve kiya
  const resolvedParams = await searchParams;

  return (
    <div className='flex flex-col w-full'>
      
      <div className='w-full max-w-7xl mx-auto px-8 pt-8 pb-2 flex flex-col sm:flex-row justify-between items-center gap-4'>
        <SearchBar />
        <AddSnippets />
      </div>

      <div className='w-full'>
        {/* 4. Resolved parameters ko Table tak pass kar diya */}
        <SnippetsTable searchParams={resolvedParams} />
      </div>
      
    </div>
  );
};

export default SnippetTemplate;