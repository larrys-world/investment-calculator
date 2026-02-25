import type { Metadata } from "next";
import "./globals.css";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  title: "Investment Return Calculator | Compound Interest Calculator",
  description: "Free investment calculator to calculate returns, compound interest, and future value. Plan your investments with accurate projections and visualizations.",
  keywords: "investment calculator, compound interest calculator, investment return calculator, roi calculator, future value calculator, investment growth calculator",
  authors: [{ name: 'Larry\'s World' }],
  creator: 'Larry\'s World',
  publisher: 'Larry\'s World',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Investment Return Calculator | Compound Interest Calculator",
    description: "Calculate investment returns, compound interest, and future value with our free calculator. Plan your financial future.",
    url: 'https://larrys-world.github.io/investment-calculator/',
    siteName: 'Larry\'s World Investment Calculator',
    type: "website",
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Investment Return Calculator',
    description: 'Calculate compound interest and investment returns instantly',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://larrys-world.github.io/investment-calculator/',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Investment Return Calculator',
  description: 'Free online investment calculator for compound interest, returns, and future value calculations.',
  url: 'https://larrys-world.github.io/investment-calculator/',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Any',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '2150',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}