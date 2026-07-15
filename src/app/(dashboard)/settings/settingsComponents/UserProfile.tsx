'use client'
import React, { useState } from 'react';
import { EllipsisVertical, UserCog, KeyRound, X, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

const UserProfile = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [modalType, setModalType] = useState<'none' | 'username' | 'password'>('none');
  const [loading, setLoading] = useState(false);
  
  const [newUsername, setNewUsername] = useState('');
  const [passwords, setPasswords] = useState({ old_password: '', new_password: '' });
  const [message, setMessage] = useState('');

  const initials = user?.username ? user.username.substring(0, 2).toUpperCase() : 'U';

  const handleUpdateUsername = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/update-username', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: newUsername }),
        credentials: 'include' // <--- Zaroori hai!
      });
      if (res.ok) {
        window.location.reload(); 
      } else {
        const data = await res.json();
        setMessage(data.error || 'Update failed');
      }
    } catch  { setMessage('Something went wrong'); }
    finally { setLoading(false); }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(passwords),
        credentials: 'include' // <--- Zaroori hai!
      });
      if (res.ok) {
        setModalType('none');
        alert('Password updated successfully!');
      } else {
        const data = await res.json();
        setMessage(data.error || 'Update failed');
      }
    } catch  { setMessage('Something went wrong'); }
    finally { setLoading(false); }
  };

  return (
    <div className='w-full border-b border-gray-200 dark:border-gray-700 py-4 flex items-center justify-between'>
      <div className='flex items-center gap-4'>
        <div className='h-12 w-12 bg-indigo-600 text-white flex justify-center items-center rounded-full shadow-md'>
          <span className='text-lg font-bold tracking-wider'>{initials}</span>
        </div>
        <h4 className='text-lg font-semibold text-gray-800 dark:text-gray-100'>{user?.username || 'Loading...'}</h4>
      </div>

      <div className='relative'>
        <button onClick={() => setIsOpen(!isOpen)} className='p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition'>
          <EllipsisVertical size={20} className="text-gray-600 dark:text-gray-300" />
        </button>

        {isOpen && (
          <div className='absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl z-50'>
            <button onClick={() => { setModalType('username'); setIsOpen(false); }} className='w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-700'>
              <UserCog size={16} /> Update Username
            </button>
            <button onClick={() => { setModalType('password'); setIsOpen(false); }} className='w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-700'>
              <KeyRound size={16} /> Reset Password
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {modalType !== 'none' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] backdrop-blur-sm">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-white dark:bg-gray-900 p-6 rounded-2xl w-96 shadow-2xl relative">
              <button onClick={() => setModalType('none')} className="absolute top-4 right-4"><X size={20} /></button>
              <h3 className="text-xl font-bold mb-4">{modalType === 'username' ? 'Update Username' : 'Change Password'}</h3>
              {message && <p className="text-red-500 text-sm mb-3">{message}</p>}
              <form onSubmit={modalType === 'username' ? handleUpdateUsername : handleUpdatePassword} className="flex flex-col gap-4">
                {modalType === 'username' ? (
                  <input type="text" placeholder="New Username" required value={newUsername} onChange={(e) => setNewUsername(e.target.value)} className="w-full p-3 rounded-lg border dark:bg-gray-800" />
                ) : (
                  <>
                    <input type="password" placeholder="Old Password" required value={passwords.old_password} onChange={(e) => setPasswords({...passwords, old_password: e.target.value})} className="w-full p-3 rounded-lg border dark:bg-gray-800" />
                    <input type="password" placeholder="New Password" required value={passwords.new_password} onChange={(e) => setPasswords({...passwords, new_password: e.target.value})} className="w-full p-3 rounded-lg border dark:bg-gray-800" />
                  </>
                )}
                <button disabled={loading} type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 flex justify-center">
                  {loading ? <Loader2 className="animate-spin" /> : "Save Changes"}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default UserProfile;