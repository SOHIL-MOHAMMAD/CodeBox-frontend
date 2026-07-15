'use client'
import React from 'react'
import { LogOut, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';

const Logout = () => {
  const { logout } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await logout();
    setLoading(false);
  }

  return (
    <div className='my-5 pb-6 flex flex-col gap-4'>
      <h3 className='text-xl font-bold text-gray-800 dark:text-gray-200' >Account</h3>
      <button 
        onClick={handleLogout}
        disabled={loading}
        className='text-red-500 hover:text-red-600 flex items-center gap-3 w-fit transition-all duration-300'
      >
        {loading ? <Loader2 className="animate-spin" /> : <LogOut size={20}/>}
        <span>Logout</span>
      </button>
    </div>
  )
}
export default Logout