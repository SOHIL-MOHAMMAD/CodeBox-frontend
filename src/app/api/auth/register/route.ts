import { NextResponse } from 'next/server';

// URL ko clean kar liya taaki double slash ka issue na ho
const DJANGO_API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export async function POST(request: Request) {
    try {
        const body = await request.json();
        
        console.log("DEBUG: Registering user to:", `${DJANGO_API_URL}/account/register/`);

        const djangoRes = await fetch(`${DJANGO_API_URL}/account/register/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        const textResponse = await djangoRes.text();
        
        if (!djangoRes.ok) {
            console.error("DEBUG: Django Register Error:", textResponse);
            return NextResponse.json(
                { error: textResponse }, 
                { status: djangoRes.status }
            );
        }

        const data = JSON.parse(textResponse);
        return NextResponse.json(data, { status: 200 });

    } catch (error) {
        console.error("DEBUG: Register Proxy Error:", error);
        return NextResponse.json({ error: 'Server unavailable' }, { status: 500 });
    }
}