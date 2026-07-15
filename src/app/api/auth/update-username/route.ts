import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const DJANGO_API_URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000/account';

export async function PUT(request: Request) {
    try {
        const cookieStore = await cookies();
        // Fix 1: Use the correct cookie name 'access'
        const accessToken = cookieStore.get('access')?.value;

        if (!accessToken) {
            return NextResponse.json({ error: 'Unauthorized. Please log in again.' }, { status: 401 });
        }

        const body = await request.json();

        const res = await fetch(`${DJANGO_API_URL}/update-username/`, {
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
        } catch  {
            console.error("Backend error: Django returned HTML during username update");
            return NextResponse.json({ error: 'Service temporarily unavailable' }, { status: 500 });
        }

        if (!res.ok) {
            // Fix 3: Forward Django's actual validation error to the frontend
            return NextResponse.json(data, { status: res.status });
        }
        
        return NextResponse.json({ message: 'Username updated successfully', user: data }, { status: 200 });

    } catch (error) {
        console.error("Update Username Proxy Error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}