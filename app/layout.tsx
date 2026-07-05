import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

import fs from 'fs';
import path from 'path';

export async function generateMetadata(): Promise<Metadata> {
  const contentFilePath = path.join(process.cwd(), 'data.json');
  try {
    if (fs.existsSync(contentFilePath)) {
      const data = JSON.parse(fs.readFileSync(contentFilePath, 'utf-8'));
      const siteName = data.site?.name || 'PT. BSS Indonesia';
      const logoUrl = data.site?.logo || '/bss-logo.png';
      return {
        title: `${siteName} - Jasa Penyedia & Pengelola Tenaga Alih Daya`,
        description: data.hero?.description || 'PT. Buana Sejahtera Sentosa',
        icons: {
          icon: logoUrl,
        }
      };
    }
  } catch (e) {
    console.error('Error generating dynamic metadata:', e);
  }

  return {
    title: 'PT. BSS Indonesia - Jasa Penyedia & Pengelola Tenaga Alih Daya',
    description: 'PT. Buana Sejahtera Sentosa merupakan perusahaan di bidang Jasa Penyedia dan Pengelola Tenaga Alih Daya.',
    icons: {
      icon: '/bss-logo.png',
    }
  };
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-white">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,700;1,400&family=Outfit:wght@300;400;700;800&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Roboto:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-white text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
