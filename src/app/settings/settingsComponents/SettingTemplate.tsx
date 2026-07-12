'use client'
import React from 'react'
import UserProfile from './UserProfile'
import Theme from './Theme'
import { Settings } from 'lucide-react';
import { motion } from 'motion/react';
import Logout from './Logout';

const SettingTemplate = () => {
  return (
    <motion.div 
    initial={{
        opacity :0,
        y : 20
      }}
      transition={{
        duration : 0.5,
        type: 'spring',
        stiffness: 120
      }}
      whileInView={{
        opacity : 1,
        y:0
      }}
    className='px-8 py-3'>
      <h2 className='md:text-2xl my-5 text-xl flex gap-5 items-center'><span>Settings</span> <Settings/></h2>
      <UserProfile/>
      <Theme/>
      <Logout/>
    </motion.div>
  )
}

export default SettingTemplate
