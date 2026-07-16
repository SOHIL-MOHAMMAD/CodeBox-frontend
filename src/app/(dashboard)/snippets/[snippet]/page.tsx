import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import CopyButton from '@/app/component/CopyButton';
import { cookies } from 'next/headers'; 

// 1. Consistent API URL
const DJANGO_API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

interface PageProps {
  params: Promise<{
    snippet: string; 
  }>;
}

async function getSingleSnippet(id: string) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('access')?.value;

    const res = await fetch(`${DJANGO_API_URL}/api/snippets/${id}/`, {
      cache: 'no-store', // Always fetch fresh data
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) return null;

    return await res.json();
  } catch (error) {
    console.error("Error fetching single snippet:", error);
    return null;
  }
}

export default async function SnippetDetail({ params }: PageProps) {
  const { snippet: id } = await params;
  const snippetData = await getSingleSnippet(id);

  if (!snippetData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-gray-700 dark:text-gray-300 px-4 text-center">
        <h1 className="text-xl font-bold mb-4">Snippet not found or Unauthorized!</h1>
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
        className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors mb-8"
      >
        <ArrowLeft size={20} />
        <span>Back to snippets</span>
      </Link>

      {/* Snippet Info Card */}
      <div className="bg-white dark:bg-transparent border border-gray-200 dark:border-gray-200/10 rounded-2xl p-8 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{snippetData.title}</h1>
          <span className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-md text-sm font-semibold uppercase tracking-wider">
            {snippetData.language}
          </span>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mb-6">{snippetData.description}</p>
      </div>

      {/* Code Display */}
      <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-300 dark:border-gray-800">
        <div className="bg-[#1e1e1e] flex items-center justify-between px-4 py-3">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <CopyButton code={snippetData.code} />
        </div>
        <div className="overflow-x-auto">
          <SyntaxHighlighter 
            language={snippetData.language?.toLowerCase() || 'text'} 
            style={vscDarkPlus}
            customStyle={{ margin: 0, padding: '1rem', backgroundColor: '#1e1e1e' }}
            showLineNumbers={true}
          >
            {snippetData.code}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  );
}