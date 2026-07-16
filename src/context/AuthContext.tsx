"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export interface User {
    id: number;
    username: string;
}

export interface RegisterData {
    username: string;
    email: string;
    password: string;
    confirm_password?: string;
}

export interface PasswordUpdateData {
    old_password: string;
    new_password: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    login: (username: string, password: string) => Promise<void>;
    register: (userData: RegisterData) => Promise<void>;
    logout: () => Promise<void>;
    updateUsername: (newUsername: string) => Promise<void>; 
    updatePassword: (passwords: PasswordUpdateData) => Promise<void>;
    deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    // 1. Auth check runs only on mount
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch('/api/auth/refresh', { 
                    method: 'POST', 
                    credentials: 'include' 
                });
                
                if (res.ok) {
                    const storedUsername = localStorage.getItem('username');
                    const storedId = localStorage.getItem('user_id');
                    if (storedId && storedUsername) {
                        setUser({ id: parseInt(storedId), username: storedUsername });
                    }
                }
            } catch (err) {
                console.error("Auth check failed", err);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, []);

    const login = async (username: string, password: string) => {
        setError(null);
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
            credentials: 'include'
        });

        const data = await res.json();
        if (!res.ok) {
            setError(data.error || 'Login Failed');
            throw new Error(data.error || 'Login Failed');
        }

        setUser(data.user);
        localStorage.setItem('user_id', data.user.id.toString());
        localStorage.setItem('username', data.user.username);
        router.push('/snippets');
    };

    const register = async (userData: RegisterData) => {
        setError(null);
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData),
            credentials: 'include'
        });

        const data = await res.json();
        if (!res.ok) {
            setError(data.error || 'Registration failed');
            throw new Error(data.error || 'Registration failed');
        }
        router.push('/login');
    };

    const logout = async () => {
        await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
        setUser(null);
        localStorage.removeItem('user_id');
        localStorage.removeItem('username');
        router.push('/login');
    };

    const updateUsername = async (newUsername: string) => {
        setError(null);
        const res = await fetch('/api/auth/update-username', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: newUsername }),
            credentials: 'include'
        });
        if (!res.ok) {
            const data = await res.json();
            setError(data.error || 'Failed to update username');
            throw new Error('Failed to update username');
        }
        
        if (user) {
            setUser({ ...user, username: newUsername });
            localStorage.setItem('username', newUsername);
        }
    };

    const updatePassword = async (passwords: PasswordUpdateData) => {
        setError(null);
        const res = await fetch('/api/auth/change-password', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(passwords),
            credentials: 'include'
        });
        if (!res.ok) {
            const data = await res.json();
            setError(data.error || 'Failed to update password');
            throw new Error('Failed to update password');
        }
    };

    const deleteAccount = async () => {
        const res = await fetch('/api/auth/delete-account', { 
            method: 'DELETE',
            credentials: 'include' 
        });
        if (!res.ok) throw new Error('Failed to delete account');
        
        setUser(null);
        localStorage.removeItem('user_id');
        localStorage.removeItem('username');
        router.push('/register');
    };

    return (
        <AuthContext.Provider value={{ 
            user, isAuthenticated: !!user, isLoading, error, login, register, logout, 
            updateUsername, updatePassword, deleteAccount
        }}>
            {!isLoading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};