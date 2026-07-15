import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const DJANGO_API_URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000';

export async function POST(request: Request) {
    try {
        // 1. Request body ko dhyan se padho
        const body = await request.json();
        console.log("--- PROXY RECEIVED BODY ---", body);

        // Validation check
        if (!body.username || !body.password) {
            return NextResponse.json({ error: "Username and Password required" }, { status: 400 });
        }

        // 2. Django ko request bhejo
        const djangoRes = await fetch(`${DJANGO_API_URL}/account/login/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        const textResponse = await djangoRes.text();
        console.log("--- DJANGO RAW RESPONSE ---", textResponse);

        if (!djangoRes.ok) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: djangoRes.status });
        }

        const data = JSON.parse(textResponse);
        const cookieStore = await cookies();

        // 3. Cookies Set karo (Path / zaroori hai)
        cookieStore.set('access', data.access, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 15,
        });

        cookieStore.set('refresh_token', data.refresh, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 * 7,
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