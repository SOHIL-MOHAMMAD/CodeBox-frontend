import { NextResponse } from 'next/server';

const DJANGO_API_URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        
        console.log("DEBUG: Register API called, sending to:", `${DJANGO_API_URL}/account/register/`);

        const djangoRes = await fetch(`${DJANGO_API_URL}/account/register/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        const textResponse = await djangoRes.text(); // Pehle text mein lo
        
        if (!djangoRes.ok) {
            console.error("DEBUG: Django Register Error Response:", textResponse);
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