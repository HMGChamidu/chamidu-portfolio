import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Snowfall from './Snowfall';

// Set NEXT_PUBLIC_SITE_URL in Vercel (with https://) once the custom domain is live.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://chamidu-portfolio.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Chamidu Sandeepa — DevOps & Full-Stack Engineer',
  description:
    'Chamidu Sandeepa is a Computing and Information Systems undergraduate focused on DevOps engineering and full-stack development.',
  openGraph: {
    title: 'Chamidu Sandeepa — Engineering with intention.',
    description: 'Aspiring DevOps & Full-Stack Engineer.',
    type: 'website',
    siteName: 'Chamidu Sandeepa',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chamidu Sandeepa — Engineering with intention.',
    description: 'Aspiring DevOps & Full-Stack Engineer.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Snowfall />
        {children}
      </body>
    </html>
  );
}
