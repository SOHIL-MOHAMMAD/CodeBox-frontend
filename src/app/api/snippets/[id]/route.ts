// src/app/api/snippets/[id]/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const DJANGO_API_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

// 1. PATCH Method - Favorite aur Trash status update karne ke liye
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        // Next.js 15 requires awaiting params
        const resolvedParams = await params;
        const id = resolvedParams.id;

        const cookieStore = await cookies();
        const accessToken = cookieStore.get('access')?.value;

        if (!accessToken) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();

        // THE FIX: Django hamesha end mein trailing slash '/' expect karta hai PATCH requests ke liye!
        const targetUrl = `${DJANGO_API_URL}/api/snippets/${id}/`;
        
        const djangoRes = await fetch(targetUrl, {
            method: 'PATCH',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`
            },
            body: JSON.stringify(body),
        });

        if (!djangoRes.ok) {
            const errorText = await djangoRes.text();
            console.error(`DEBUG: Django PATCH Error for ID ${id}:`, errorText);
            return NextResponse.json({ error: 'Failed to update' }, { status: djangoRes.status });
        }

        const data = await djangoRes.json();
        return NextResponse.json(data, { status: 200 });

    } catch (error) {
        console.error("Proxy PATCH Error:", error);
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}

// 2. DELETE Method - Trash se permanently delete karne ke liye
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const resolvedParams = await params;
        const id = resolvedParams.id;

        const cookieStore = await cookies();
        const accessToken = cookieStore.get('access')?.value;

        if (!accessToken) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const targetUrl = `${DJANGO_API_URL}/api/snippets/${id}/`;
        
        const djangoRes = await fetch(targetUrl, {
            method: 'DELETE',
            headers: { 
                'Authorization': `Bearer ${accessToken}`
            },
        });

        if (!djangoRes.ok) {
            console.error(`DEBUG: Django DELETE Error for ID ${id}`);
            return NextResponse.json({ error: 'Failed to delete' }, { status: djangoRes.status });
        }

        // DELETE (204 No Content) doesn't return JSON, so we return a success flag
        return NextResponse.json({ success: true }, { status: 200 });

    } catch (error) {
        console.error("Proxy DELETE Error:", error);
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}