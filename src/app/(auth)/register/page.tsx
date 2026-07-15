"use client";

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirm_password: ''
    });
    const [error, setError] = useState('');
    const { isLoading, register } = useAuth();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        if (formData.password !== formData.confirm_password) {
            return setError('Passwords do not match');
        }

        try {
            await register(formData);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Registration failed. Username or email may already be taken.');
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#1E1E24] py-12 px-4 sm:px-6 lg:px-8">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="max-w-md w-full space-y-8 bg-gray-900/50 p-10 rounded-2xl border border-gray-800 shadow-2xl backdrop-blur-sm"
            >
                <div>
                    <h2 className="mt-2 text-center text-3xl font-bold text-gray-100 tracking-tight">
                        Create an account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-400">
                        Join CodeBox to manage your snippets
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm text-center font-medium"
                        >
                            {error}
                        </motion.div>
                    )}
                    
                    <div className="space-y-4">
                        {['username', 'email', 'password', 'confirm_password'].map((field) => (
                            <div key={field}>
                                <label className="block text-sm font-medium text-gray-300 mb-1 capitalize" htmlFor={field}>
                                    {field.replace('_', ' ')}
                                </label>
                                <input
                                    id={field}
                                    type={field.includes('password') ? 'password' : 'text'}
                                    name={field}
                                    required
                                    value={formData[field as keyof typeof formData]}
                                    onChange={handleChange}
                                    className="block w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#CFDBD5] focus:border-transparent transition-all sm:text-sm"
                                    placeholder={`Enter your ${field.replace('_', ' ')}`}
                                />
                            </div>
                        ))}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-gray-900 bg-[#CFDBD5] hover:bg-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-[#CFDBD5] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                        {isLoading ? 'Creating account...' : 'Register'}
                    </button>
                    
                    <div className="text-sm text-center mt-4 pt-4 border-t border-gray-800">
                        <span className="text-gray-400">Already have an account? </span>
                        <Link href="/login" className="font-medium text-[#CFDBD5] hover:text-white transition-colors">
                            Sign in here
                        </Link>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}