'use client'
import React from 'react'
import SettingTemplate from './settingsComponents/SettingTemplate'
import { motion } from 'motion/react';

const Settings = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto">
      <SettingTemplate/>
    </motion.div>
  )
}
export default Settings