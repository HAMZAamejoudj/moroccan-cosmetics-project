import type { Metadata } from 'next';
import Link from 'next/link';

const CANONICAL = 'https://moroccan-cosmetics.com/en/';

export const metadata: Metadata = {
  title: 'Moroccan Cosmetics Manufacturer | Wholesale & Private Label',
  description:
    'Wholesale argan oil, prickly pear seed oil, black soap, rhassoul clay and rose water from Morocco. Private label manufacturing for beauty brands, spas and distributors worldwide.',
  alternates: {
    canonical: CANONICAL,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const REDIRECT_SCRIPT = `(function(){try{var l=(navigator.language||'').toLowerCase();var t=l.indexOf('fr')===0?'/fr/':l.indexOf('ar')===0?'/ar/':'/en/';window.location.replace(t);}catch(e){window.location.replace('/en/');}})();`;

/**
 * `/` is normally 301-redirected to `/en/` by the server (vercel.json / .htaccess).
 * If a request still reaches this page (local dev, misconfigured host), send the
 * visitor straight to their language homepage instead of showing an interim screen.
 */
export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: REDIRECT_SCRIPT }} />
      <noscript>
        <meta httpEquiv="refresh" content="0;url=/en/" />
      </noscript>
      <main style={{ minHeight: '100vh', background: '#ffffff' }} aria-busy="true">
        <h1 style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
          Moroccan Cosmetics Manufacturer
        </h1>
        <noscript>
          <p style={{ textAlign: 'center', paddingTop: '4rem', fontFamily: 'system-ui, sans-serif' }}>
            <Link href="/en/">Moroccan Cosmetics</Link>
          </p>
        </noscript>
      </main>
    </>
  );
}
