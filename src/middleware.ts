import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const token = request.cookies.get('refresh_token')?.value;
    
    const path = request.nextUrl.pathname;
    const isAuthPage = path.startsWith('/login') || path.startsWith('/register');
    const isApiRoute = path.startsWith('/api');

    if (isApiRoute) return NextResponse.next();

    // Agar login nahi hai aur public page par nahi hai -> unko Login par bhej do
    if (!token && !isAuthPage) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // Agar login hai aur galti se wapas login page par ja raha hai -> Snippets par bhejo
    if (token && isAuthPage) {
        return NextResponse.redirect(new URL('/snippets', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};