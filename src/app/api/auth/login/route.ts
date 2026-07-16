import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const DJANGO_API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // 1. Django ko request bhejo
        const djangoRes = await fetch(`${DJANGO_API_URL}/account/login/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        // Backend se ayi response text read karo
        const textResponse = await djangoRes.text();
        
        // 2. Handle Non-JSON errors (like 502 Bad Gateway)
        if (!djangoRes.ok) {
            return NextResponse.json(
                { error: "Invalid credentials or server error" }, 
                { status: djangoRes.status }
            );
        }

        const data = JSON.parse(textResponse);
        const cookieStore = await cookies();

        // 3. Cookies Set karo
        // secure: true production pe HTTPS ke liye zaroori hai
        const isProduction = process.env.NODE_ENV === 'production';

        cookieStore.set('access', data.access, {
            httpOnly: true,
            secure: isProduction, 
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 15, // 15 mins
        });

        cookieStore.set('refresh_token', data.refresh, {
            httpOnly: true,
            secure: isProduction,
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 * 7, // 7 days
        });

        return NextResponse.json({ 
            user: { id: data.user_id, username: data.username },
            message: 'Success' 
        }, { status: 200 });

    } catch (error) {
        console.error("--- LOGIN PROXY CRASHED ---", error);
        return NextResponse.json({ error: 'Server unavailable' }, { status: 500 });
    }
}