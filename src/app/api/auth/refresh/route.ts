import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const REFRESH_URL = 'http://127.0.0.1:8000/account/token/refresh/';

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
            cookieStore.delete('refresh_token'); // Session khatam karo
            return NextResponse.json({ error: 'Session expired' }, { status: 401 });
        }

        const data = JSON.parse(textData);

        // 1. Access token set karo
        cookieStore.set('access', data.access, {
            httpOnly: true,
            secure: false, 
            sameSite: 'lax',
            path: '/',
        });

        // 2. IMPORTANT: Agar Django naya refresh token de raha hai, toh usey save karo!
        if (data.refresh) {
            cookieStore.set('refresh_token', data.refresh, {
                httpOnly: true,
                secure: false,
                sameSite: 'lax',
                path: '/',
            });
        }

        return NextResponse.json({ message: 'Refreshed' }, { status: 200 });

    } catch (error) {
        console.error("Refresh Proxy Error:", error);
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}