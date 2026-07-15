// src/app/api/snippets/route.ts
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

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
    
    const baseUrl = (process.env.BACKEND_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
    const targetUrl = `${baseUrl}/api/snippets/${queryString ? `?${queryString}` : ''}`;
    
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