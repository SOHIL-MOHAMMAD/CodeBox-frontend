import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Consistent variable name: NEXT_PUBLIC_API_URL
const DJANGO_API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const cookieStore = await cookies();
        const accessToken = cookieStore.get('access')?.value;

        if (!accessToken) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();

        // Trailing slash '/' is CRITICAL for Django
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
            console.error(`DEBUG: Django PATCH Error [${id}]:`, errorText);
            return NextResponse.json({ error: 'Failed to update' }, { status: djangoRes.status });
        }

        const data = await djangoRes.json();
        return NextResponse.json(data, { status: 200 });

    } catch (error) {
        console.error("Proxy PATCH Error:", error);
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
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

        // 204 No Content success check
        if (!djangoRes.ok) {
            console.error(`DEBUG: Django DELETE Error [${id}]`);
            return NextResponse.json({ error: 'Failed to delete' }, { status: djangoRes.status });
        }

        return NextResponse.json({ success: true }, { status: 200 });

    } catch (error) {
        console.error("Proxy DELETE Error:", error);
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}