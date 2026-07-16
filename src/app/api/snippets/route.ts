// src/app/api/snippets/route.ts
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

// 1. URL ko TOP par define karo taaki dono (GET aur POST) isko use kar sakein
const DJANGO_API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export async function GET(request: NextRequest) {
    const cookieStore = await cookies();
    
    console.log("Cookies found by proxy:", cookieStore.getAll().map(c => c.name));
    
    const accessToken = cookieStore.get('access')?.value || cookieStore.get('access_token')?.value;

    console.log("Token in Proxy (Access):", accessToken ? "FOUND" : "MISSING");

    if (!accessToken) {
        return NextResponse.json({ error: "Unauthorized: No token found" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const queryString = searchParams.toString();
    
    // 2. Yahan baseUrl ki jagah global DJANGO_API_URL use kiya hai
    const targetUrl = `${DJANGO_API_URL}/api/snippets/${queryString ? `?${queryString}` : ''}`;
    
    console.log("Proxying request to:", targetUrl); 

    const res = await fetch(targetUrl, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        }
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
}

export async function POST(request: Request) {
    try {
        const cookieStore = await cookies();
        const accessToken = cookieStore.get('access')?.value;

        if (!accessToken) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        console.log("DEBUG: Proxy forwarding new snippet to Django:", body);

        // 3. Ab yahan DJANGO_API_URL perfectly kaam karega!
        const djangoRes = await fetch(`${DJANGO_API_URL}/api/snippets/`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}` 
            },
            body: JSON.stringify(body),
        });

        const textResponse = await djangoRes.text();
        
        if (!djangoRes.ok) {
            console.error("DEBUG: Django failed to create snippet:", textResponse);
            return NextResponse.json({ error: textResponse }, { status: djangoRes.status });
        }

        const data = JSON.parse(textResponse);
        return NextResponse.json(data, { status: 201 });

    } catch (error) {
        console.error("POST Snippet Proxy Error:", error);
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}