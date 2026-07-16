import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Base API URL ko clean rakho (domain tak)
const DJANGO_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export async function PUT(request: Request) {
    try {
        const cookieStore = await cookies();
        const accessToken = cookieStore.get('access')?.value;

        if (!accessToken) {
            return NextResponse.json({ error: 'Unauthorized. Please log in again.' }, { status: 401 });
        }

        const body = await request.json();

        // Django endpoint ko explicit rakho (yahan /account/ add kar diya)
        const targetUrl = `${DJANGO_BASE_URL}/account/update-username/`;

        const res = await fetch(targetUrl, {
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
            console.error("Backend Error: Django returned non-JSON response");
            return NextResponse.json({ error: 'Service temporarily unavailable' }, { status: 502 });
        }
        
        if (!res.ok) {
            // Django ke validation errors (e.g., username already exists) wapas frontend ko bhej do
            return NextResponse.json(data, { status: res.status });
        }
        
        return NextResponse.json({ success: true, message: 'Username updated successfully', user: data }, { status: 200 });

    } catch (error) {
        console.error("Update Username Proxy Error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}