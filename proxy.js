
import { NextResponse } from 'next/server';

export async function proxy(request) {
    if (['/pond.js', '/login.css'].includes(request.nextUrl.pathname)) return NextResponse.next();
    

    if (!process.env.SITE_PASSWORD) {
        return new Response('login in construction, try later', {status: 500});
    }
        
    const token = await hash(process.env.SITE_PASSWORD);

    //show page if alr logged 
    if (request.cookies.get('auth')?.value === token) return NextResponse.next();

    // pass form
    if (request.method === 'POST') {
        const form = await request.formData();
        if (await hash(String(form.get('password'))) === token) {
        const response = NextResponse.redirect(request.nextUrl, 303);
            response.cookies.set('auth', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 3600*24*7
            });
            return response;
        }
        const url = new URL(request.url);
        url.searchParams.set('wrong', '1');
        return NextResponse.redirect(url, 303);
    }

    return NextResponse.rewrite(new URL('/login.html', request.url));
}

async function hash(text) {
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
}
