import React from 'react';
import SnippetTemplate from './snippetComponents/SnippetTemplate';

// 1. Page component ke liye searchParams ka type define karein
interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

// 2. Props me searchParams receive karein
const Snippets = ({ searchParams }: PageProps) => {
  return (
    <div>
      {/* 3. searchParams ko Template component tak pass kar dein */}
      <SnippetTemplate searchParams={searchParams} />  
    </div>
  );
};

export default Snippets;