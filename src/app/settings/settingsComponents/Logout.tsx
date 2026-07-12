import React from 'react'
import { LogOut } from 'lucide-react';
const Logout = () => {
  return (
    <div className='my-5 border-b border-[#CFDBD5] pb-6 flex flex-col gap-4'>
      <h3 className='text-xl font-bold text-[#333533]' >Logout </h3>

      <button className='hover:text-red-600 flex gap-4 transform transition-colors duration-300'>
        <span>logout </span>
        <LogOut/>
      </button>
    </div>
  )
}

export default Logout
