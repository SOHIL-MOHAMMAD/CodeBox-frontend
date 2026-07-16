import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// 1. URL ko clean kar liya taaki double slash ka issue na ho
const DJANGO_API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
const REFRESH_URL = `${DJANGO_API_URL}/account/token/refresh/`;

// 2. Cookie settings ko dynamic banaya
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // Production pe HTTPS chahiye
    sameSite: 'lax' as const, 
    path: '/',
};

export async function POST() {
    try {
        const cookieStore = await cookies();
        const refreshToken = cookieStore.get('refresh_token')?.value;

        if (!refreshToken) {
            return NextResponse.json({ error: 'No refresh token' }, { status: 401 });
        }

        const djangoRes = await fetch(REFRESH_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh: refreshToken }),
        });

        const textData = await djangoRes.text();
        
        if (!djangoRes.ok) {
            console.error("DEBUG: Django Refresh Failed:", textData);
            cookieStore.delete('access');
            cookieStore.delete('refresh_token');
            return NextResponse.json({ error: 'Session expired' }, { status: 401 });
        }

        const data = JSON.parse(textData);

        // 3. Updated cookie settings use ki
        cookieStore.set('access', data.access, cookieOptions);

        if (data.refresh) {
            cookieStore.set('refresh_token', data.refresh, cookieOptions);
        }

        return NextResponse.json({ message: 'Refreshed' }, { status: 200 });

    } catch (error) {
        console.error("Refresh Proxy Error:", error);
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}