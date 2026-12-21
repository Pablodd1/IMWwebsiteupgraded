import { NextResponse } from "next/server";
import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'

let locales = ['en', 'es'];

// Get the preferred locale, similar to the above or using a library
function getLocale(request) {
    let headers = { 'accept-language': 'en-US,en;q=0.5' }
    let languages = new Negotiator({ headers }).languages()
    let defaultLocale = 'en'

    return match(languages, locales, defaultLocale);
}

export function middleware(request) {
    const { pathname } = request.nextUrl;

    if (pathname.startsWith('/server/')) {
        return;
    }

    if (pathname.startsWith('/api/')) {
        return;
    }

    if (pathname.startsWith('/forms/')) {
        return NextResponse.rewrite(new URL('/404', request.url));
    }

    // Never locale-redirect static files or AI/SEO root endpoints
    if (/\.(?:mp4|webm|ogg|mp3|wav|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot|txt|xml|json|webmanifest|css|js|map)$/i.test(pathname)) {
        return;
    }

    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    );

    if (pathnameHasLocale) {
        if (/[A-Z]/.test(pathname)) {
            const lowerUrl = request.nextUrl.clone();
            lowerUrl.pathname = pathname.toLowerCase();
            return NextResponse.redirect(lowerUrl, 308);
        }
        return;
    }

    const locale = getLocale(request);
    request.nextUrl.pathname = `/${locale}${pathname.toLowerCase()}`;
    return NextResponse.redirect(request.nextUrl, 308);
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|tawk.to.js|gallery|videos|favicon|apple|android|site.webmanifest|logos|font|logo.png|robots.txt|sitemap.xml|llms.txt|llms-full.txt|agent-permissions.json|manifest.json|svg|raster).*)',
    ],
};
