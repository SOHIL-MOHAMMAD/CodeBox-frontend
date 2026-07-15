import CopyButton from '@/app/component/CopyButton'
import React from 'react'
import { ArrowLeft } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Link from 'next/link';

// 1. IMPORT COOKIES (Server-side token access ke liye zaroori hai)
import { cookies } from 'next/headers';

interface PageProps {
  params: Promise<{
    favid: string; 
  }>;
}

async function getSingleSnippet(id: string) {
  try {
    // 2. COOKIE SE TOKEN NIKALO
    const cookieStore = await cookies();
    const token = cookieStore.get('access')?.value;

    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'}/api/snippets/${id}/`, {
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

export default async function FavoriteSnippet({params} : PageProps){

  const resolvedParams = await params;
  
  const snippetData = await getSingleSnippet(resolvedParams.favid);

  if (!snippetData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-gray-700">
        <h1 className="text-2xl font-bold mb-4">Snippet not found!</h1>
        <Link href="/snippets" className="text-blue-500 hover:underline">
          Go back to all snippets
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-8 min-h-screen">
  
      <Link 
        href="/favorite" 
        className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-8"
      >
        <ArrowLeft size={20} />
        <span>Back to Favorites</span>
      </Link>

      <div className="bg-white dark:bg-[#1E1E24] border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm mb-6">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{snippetData.title}</h1>
          <span className="bg-gray-900 dark:bg-gray-700 text-white px-3 py-1 rounded-md text-sm font-semibold uppercase tracking-wider">
            {snippetData.language}
          </span>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 leading-relaxed">
          {snippetData.description}
        </p>

        {/* Tags Section */}
        {snippetData.tags_details && snippetData.tags_details.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 dark:border-gray-800">
            {snippetData.tags_details.map((tag: { id: number, name: string }) => (
              <span 
                key={tag.id} 
                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm font-mono"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-800">
        <div className="bg-[#1e1e1e] flex items-center justify-between px-4 py-3 border-b border-gray-700">
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-gray-400 text-xs font-mono">
              {snippetData.language.toLowerCase()} snippet
            </div>
          </div>
          
          <CopyButton code={snippetData.code} />
          
        </div>

        <SyntaxHighlighter 
          language={snippetData.language.toLowerCase()} 
          style={vscDarkPlus}
          customStyle={{ margin: 0, padding: '1.5rem', fontSize: '15px' }}
          showLineNumbers={true}
        >
          {snippetData.code}
        </SyntaxHighlighter>
      </div>

    </div>
  );
}