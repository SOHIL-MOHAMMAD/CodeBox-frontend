import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import CopyButton from '@/app/component/CopyButton';

// 1. IMPORT COOKIES (Server side token ke liye)
import { cookies } from 'next/headers'; 

interface PageProps {
  params: Promise<{
    snippet: string; 
  }>;
}

async function getSingleSnippet(id: string) {
  try {
    // 2. COOKIE SE TOKEN NIKALO
    const cookieStore = await cookies();
    const token = cookieStore.get('access')?.value;

    const res = await fetch(`${process.env.BACKEND_URL}/api/snippets/${id}/`, {
      cache: 'no-store',
      // 3. HEADERS MEIN TOKEN PASS KARO
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
      throw new Error(`Snippet not found or Unauthorized (Status: ${res.status})`);
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching single snippet:", error);
    return null;
  }
}

export default async function SnippetDetail({ params }: PageProps) {
  
  const resolvedParams = await params;
  const snippetData = await getSingleSnippet(resolvedParams.snippet);

  if (!snippetData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-gray-700 dark:text-gray-300 px-4 text-center">
        <h1 className="text-xl sm:text-2xl font-bold mb-4">Snippet not found!</h1>
        <Link href="/snippets" className="text-blue-500 hover:underline">
          Go back to all snippets
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 min-h-screen w-full">
      <Link 
        href="/snippets" 
        className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors mb-6 sm:mb-8"
      >
        <ArrowLeft size={20} />
        <span className="text-sm sm:text-base">Back to snippets</span>
      </Link>

      {/* Snippet Info Card */}
      <div className="bg-white dark:bg-transparent border border-gray-200 dark:border-gray-200/10 rounded-2xl p-5 sm:p-8 shadow-sm mb-6">
        
        {/* Header: Stacks on mobile, side-by-side on larger screens */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 break-words w-full sm:w-auto">
            {snippetData.title}
          </h1>
          <span className="shrink-0 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold uppercase tracking-wider">
            {snippetData.language}
          </span>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg mb-6 leading-relaxed">
          {snippetData.description}
        </p>

        {/* Tags Section */}
        {snippetData.tags_details && snippetData.tags_details.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200 dark:border-gray-100/10">
            {snippetData.tags_details.map((tag: { id: number, name: string }) => (
              <span 
                key={tag.id} 
                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-xs sm:text-sm font-mono border border-gray-200 dark:border-gray-700"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Code Display Section with Syntax Highlighting */}
      <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-300 dark:border-gray-800 w-full">
        <div className="bg-gray-100 dark:bg-[#1e1e1e] flex items-center justify-between px-3 sm:px-4 py-3 border-b border-gray-300 dark:border-gray-700">
          
          <div className="flex items-center gap-3 sm:gap-4">
            {/* MacOS style window controls */}
            <div className="flex gap-1.5 sm:gap-2">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500"></div>
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></div>
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-gray-500 dark:text-gray-400 text-[10px] sm:text-xs font-mono lowercase">
              {snippetData.language} snippet
            </div>
          </div>
          
          <CopyButton code={snippetData.code} />
          
        </div>

        {/* Syntax Highlighter Wrapper - handles horizontal scroll naturally */}
        <div className="w-full text-sm sm:text-base overflow-x-auto">
          <SyntaxHighlighter 
            language={snippetData.language.toLowerCase()} 
            style={vscDarkPlus}
            customStyle={{ 
              margin: 0, 
              padding: '1rem', // slightly less padding for mobile
              minWidth: '100%',
              backgroundColor: '#1e1e1e' // Ensuring dark theme matches
            }}
            showLineNumbers={true}
          >
            {snippetData.code}
          </SyntaxHighlighter>
        </div>
      </div>

    </div>
  );
}