import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Environment variable for dynamic URL
const DJANGO_API_URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000/account';

export async function POST() {
    try {
        const cookieStore = await cookies();
        
        // Fix: Use correct cookie names matching the login route
        const refreshToken = cookieStore.get('refresh')?.value;
        const accessToken = cookieStore.get('access')?.value;

        if (refreshToken && accessToken) {
            try {
                await fetch(`${DJANGO_API_URL}/logout/`, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessToken}`
                    },
                    body: JSON.stringify({ refresh: refreshToken }),
                });
            } catch (backendError) {
                console.error("Backend logout failed, but clearing local cookies.", backendError);
            }
        }

        // Destroy the cookies
        cookieStore.delete('access');
        cookieStore.delete('refresh');

        return NextResponse.json({ message: 'Logged out successfully' }, { status: 200 });
        
    } catch (error) {
        console.error("Logout Error:", error);
        return NextResponse.json({ error: 'Internal Server Error during logout' }, { status: 500 });
    }
}