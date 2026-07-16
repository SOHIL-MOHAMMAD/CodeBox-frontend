// src/app/api/auth/logout/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// URL ko clean rakhne ke liye common practice
const DJANGO_API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export async function POST() {
    try {
        const cookieStore = await cookies();
        
        const refreshToken = cookieStore.get('refresh_token')?.value; 
        const accessToken = cookieStore.get('access')?.value;

        // Backend mein Token Blacklist karne ki koshish (Security best practice)
        if (refreshToken && accessToken) {
            try {
                await fetch(`${DJANGO_API_URL}/account/logout/`, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessToken}`
                    },
                    body: JSON.stringify({ refresh: refreshToken }), 
                });
            } catch (backendError) {
                // Agar backend unreachable hai, toh bhi hum local logout toh kar hi rahe hain
                console.error("Backend logout failed, clearing local cookies anyway.", backendError);
            }
        }

        // Local Cookies delete karna
        cookieStore.delete('access');
        cookieStore.delete('refresh_token');

        return NextResponse.json({ message: 'Logged out successfully' }, { status: 200 });
        
    } catch (error) {
        console.error("Logout Error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}