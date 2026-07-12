'use client'
import React from 'react'
import { motion } from 'motion/react'
const DeletedSnippets = () => {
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
    className='min-h-screen flex justify-center w-full items-center'>
      <h3 className='text-4xl text-gray-400'>No Item left</h3>
    </motion.div>
  )
}

export default DeletedSnippets
