import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const DJANGO_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/account';

export async function DELETE() {
    try {
        const cookieStore = await cookies();
        const accessToken = cookieStore.get('access')?.value;

        if (!accessToken) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const res = await fetch(`${DJANGO_API_URL}/delete-account/`, {
            method: 'DELETE',
            headers: { 
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
        });

        if (!res.ok) {
            return NextResponse.json({ error: 'Failed to delete account' }, { status: res.status });
        }

        // Account delete hone ke baad, client ki saari cookies clear kar do
        cookieStore.delete('access');
        cookieStore.delete('refresh');
        
        return NextResponse.json({ success: true, message: 'Account deleted successfully' }, { status: 200 });

    } catch (error) {
        console.error("Delete Account Proxy Error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}