'use client'

import React, { useState } from 'react';
import { EllipsisVertical, UserCog, KeyRound } from 'lucide-react';
import Link from 'next/link';

const UserProfile = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // Clean, white background with a subtle bottom border to act as a top-nav
    <div className='w-full  border-b border-[#CFDBD5] py-4 flex items-center justify-between'>
      
      {/* Left side: Avatar and Name */}
      <div className='flex items-center gap-4'>
        <div className='h-12 w-12 bg-[#333533] text-white flex justify-center items-center rounded-full shadow-sm'>
          <h3 className='text-lg font-bold tracking-wider'>SM</h3>
        </div>
        <h4 className='text-lg font-semibold text-gray-800'>Sohil Mohammad</h4>
      </div>

    
      <div className='relative'>
        

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className='p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600'
          aria-label="User menu"
          aria-expanded={isOpen}
        >
          <EllipsisVertical size={20} />
        </button>


        {isOpen && (
          <div 
            // Absolute positioning anchors this strictly to the bottom-right of the button wrapper
            className='absolute top-full right-0 mt-2 w-48 rounded-xl flex flex-col bg-white border border-[#CFDBD5] shadow-lg overflow-hidden z-50'
          >
            <Link 
              href='#' 
              className='flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#333533] transition-colors border-b border-gray-100'
            >
              <UserCog size={16} />
              Update Username
            </Link>
            
            <Link 
              href='#' 
              className='flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-600 transition-colors'
            >
              <KeyRound size={16} />
              Reset Password
            </Link>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default UserProfile;