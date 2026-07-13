'use client'
import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyButtonProps {
  code: string;
}

export default function CopyButton({ code }: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      
      // Aap chaho toh yahan apna custom auto-dismissing ToastContainer bhi trigger kar sakte ho
      // Filhal inline checkmark animation lagaya hai
      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <button 
      onClick={handleCopy}
      className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors bg-[#2d2d2d] hover:bg-[#3d3d3d] px-3 py-1.5 rounded-md text-sm font-medium"
      title="Copy code"
    >
      {isCopied ? (
        <>
          <Check size={16} className="text-green-500" />
          <span className="text-green-500">Copied!</span>
        </>
      ) : (
        <>
          <Copy size={16} />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}