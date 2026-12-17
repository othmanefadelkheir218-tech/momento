import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';
import { REBUILD, REBUILD_HOME, isRebuildPage } from './lib/comingSoon';

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
    if (REBUILD) {
        // Rebuild mode: old pages are hidden — only the rebuilt pages are reachable.
        const segments = request.nextUrl.pathname.split('/').filter(Boolean);
        const [first, ...rest] = segments;
        const isLocale = (routing.locales as readonly string[]).includes(first ?? '');
        const pagePath = (isLocale ? rest : segments).join('/');

        if (!isRebuildPage(pagePath)) {
            const locale = isLocale ? first : routing.defaultLocale;
            const url = request.nextUrl.clone();
            url.pathname = REBUILD_HOME ? `/${locale}/${REBUILD_HOME}` : `/${locale}`;
            url.search = '';
            return NextResponse.redirect(url, 307);
        }
    }

    return intlMiddleware(request);
}

export const config = {
    // Match all pathnames except for internal paths
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
