
import { NextResponse } from 'next/server';

export async function proxy(request) {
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
        return loginPage('wrong, try again..')
    }

    return loginPage();
}

async function hash(text) {
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function loginPage(message = '') {
    return new Response(`
        <!DOCTYPE html>
        <html lang = "en">
        <head>
            <meta charset = "UTF-8">
            <meta name = "viewport" content = "width=device-width, initial-scale=1">
            <title> isa's archive </title>
        </head>
        <body style="font-family:sans-serif; text-align: center; padding-top: 30vh;">
        <h1>isa's archive</h1>
        <form method="POST">
            <input type="password" name="password" placeholder = "password" required autofocus>
            <button>enter</button>
        </form> 
        <p> ${message} </p>
        </body>
        </html>`, {
            status: 401, headers: {'Content-Type': 'text/html; charset=UTF-8', 'Cache-Control': 'no-store'}
        });
    
}