import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Rachad Lifa | Virtual Assistant & Data Entry Specialist',
  description: 'Expert VA specializing in flawless document formatting, high-volume data entry, Power BI dashboards, and executive assistance. 11+ years of precision data management.',
  keywords: 'virtual assistant, data entry, document formatting, Power BI, data specialist, VA services',
  generator: 'v0.app',
  openGraph: {
    title: 'Rachad Lifa | Virtual Assistant & Data Entry Specialist',
    description: 'Expert VA specializing in flawless document formatting, data entry, and Power BI dashboards.',
    url: 'https://rachad-lifa.vercel.app',
    siteName: 'Rachad Lifa',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': 'https://rachad-lifa.vercel.app/#person',
        name: 'Rachad Lifa',
        givenName: 'Rachad',
        familyName: 'Lifa',
        jobTitle: 'Virtual Assistant & Data Entry Specialist',
        description: 'Expert VA specializing in document formatting, data entry, and Power BI dashboards with 11+ years of precision data management',
        url: 'https://rachad-lifa.vercel.app',
        sameAs: 'https://www.upwork.com/freelancers/~018a755c03ad3f103f',
        worksFor: {
          '@type': 'Organization',
          name: 'Self-Employed',
        },
      },
      {
        '@type': 'ProfessionalService',
        '@id': 'https://rachad-lifa.vercel.app/#service',
        name: 'Data Processing & Virtual Assistance',
        provider: {
          '@id': 'https://rachad-lifa.vercel.app/#person',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'VA Services',
          itemListElement: [
            {
              '@type': 'Offer',
              name: 'Complex Document Conversion',
              description: 'Professional PDF conversion and document formatting',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '5.0',
                bestRating: '5',
                worstRating: '1',
                ratingCount: '1',
              },
            },
            {
              '@type': 'Offer',
              name: 'High-Volume Data Entry',
              description: 'Accurate Excel data cleaning and entry',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '5.0',
                bestRating: '5',
                worstRating: '1',
                ratingCount: '1',
              },
            },
            {
              '@type': 'Offer',
              name: 'Business Intelligence',
              description: 'Power BI dashboard creation and analysis',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '5.0',
                bestRating: '5',
                worstRating: '1',
                ratingCount: '1',
              },
            },
            {
              '@type': 'Offer',
              name: 'Executive Virtual Assistance',
              description: 'Administrative support and project coordination',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '5.0',
                bestRating: '5',
                worstRating: '1',
                ratingCount: '1',
              },
            },
          ],
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': 'https://rachad-lifa.vercel.app/#business',
        name: 'Rachad Lifa Services',
        url: 'https://rachad-lifa.vercel.app',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '5.0',
          bestRating: '5',
          worstRating: '1',
          ratingCount: '1',
          author: 'Ramzi',
        },
      },
    ],
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
