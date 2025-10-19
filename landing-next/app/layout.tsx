import './globals.css'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'

const siteName = 'Otomasi WhatsApp untuk UMKM'
const title = 'Otomasi 80% Chat WhatsApp, Tanpa Hire CS'
const description = 'Hemat 4–6 jam/hari, respon < 1 menit, tetap 100% dalam kendali kamu. Cocok untuk Fashion, Skincare, dan F&B.'
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001'
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: title,
    template: '%s | ' + siteName,
  },
  description,
  openGraph: {
    title,
    description,
    url: baseUrl,
    siteName,
    locale: 'id_ID',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#1a7f64',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        {/* Fallback favicon (SVG data URL) */}
        <link
          rel="icon"
          href={`data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%231a7f64'/><text x='50' y='58' font-size='56' text-anchor='middle' fill='white' font-family='Arial, Helvetica, sans-serif'>W</text></svg>`}
        />
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        ) : null}
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
