import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const DJANGO_API_URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000/account';

export async function PUT(request: Request) {
    try {
        const cookieStore = await cookies();
        // Fix 1: Correct cookie name 'access'
        const accessToken = cookieStore.get('access')?.value;

        if (!accessToken) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();

        const res = await fetch(`${DJANGO_API_URL}/change-password/`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`
            },
            body: JSON.stringify(body),
        });

        // Safe HTML-crash parsing
        const textData = await res.text();
        let data;
        try {
            data = JSON.parse(textData);
        } catch {
            console.error("Backend error: Django returned HTML during password change");
            return NextResponse.json({ error: 'Service temporarily unavailable' }, { status: 500 });
        }
        
        if (!res.ok) {
            // Fix 2: Return actual validation errors (e.g., password too short, old password wrong)
            return NextResponse.json(data, { status: res.status });
        }
        
        return NextResponse.json({ success: true, message: 'Password updated successfully' }, { status: 200 });

    } catch (error) {
        console.error("Password Change Proxy Error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}