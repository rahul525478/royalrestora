import type { Metadata } from 'next';
import { Playfair_Display, Inter, Hind_Siliguri } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const hindSiliguri = Hind_Siliguri({
  weight: ['400', '600', '700'],
  subsets: ['bengali'],
  variable: '--font-hind-siliguri',
  display: 'swap',
});

// ── Canonical website URL ──────────────────────────────────────────────────
const SITE_URL = 'https://hotelabhishek.netlify.app';

// ── Full Rich SEO Metadata ─────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // ── Title & Description ──────────────────────────────────────────────────
  title: {
    default:
      'The Royal Restora | Best Multi-Cuisine Family Restaurant in Kotulpur, West Bengal',
    template: '%s | The Royal Restora — Kotulpur',
  },
  description:
    'The Royal Restora (দ্যা রয়াল রেস্তোরা) is the best family restaurant in Kotulpur, West Bengal. Enjoy Royal Dum Biryani, Mughlai Handi Curry, Chinese Chowmein, Continental Pasta and more — in a premium air-conditioned ambience at Hotel Abhishek, Floor 1. Reserve your table today.',

  // ── Keywords — Local SEO focused ────────────────────────────────────────
  keywords: [
    'best restaurant in Kotulpur',
    'multi-cuisine restaurant Kotulpur',
    'family restaurant Kotulpur West Bengal',
    'Biryani restaurant Kotulpur',
    'fine dining Kotulpur',
    'restaurant near me Kotulpur',
    'food in Kotulpur',
    'best family dining West Bengal',
    'Hotel Abhishek Kotulpur restaurant',
    'Dum Biryani Kotulpur',
    'Mughlai food Kotulpur',
    'Chinese food Kotulpur',
    'Continental food Kotulpur',
    'The Royal Restora',
    'দ্যা রয়াল রেস্তোরা',
    'Bankura district restaurant',
    'lunch dinner Kotulpur',
    'table reservation Kotulpur',
    'affordable luxury dining Kotulpur',
    'premium restaurant Bankura',
  ],

  // ── Authors & Creator ────────────────────────────────────────────────────
  authors: [{ name: 'The Royal Restora', url: SITE_URL }],
  creator: 'The Royal Restora',
  publisher: 'The Royal Restora',

  // ── Canonical ────────────────────────────────────────────────────────────
  alternates: {
    canonical: SITE_URL,
  },

  // ── Open Graph ───────────────────────────────────────────────────────────
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'The Royal Restora',
    locale: 'en_IN',
    title:
      'The Royal Restora | Best Multi-Cuisine Family Restaurant in Kotulpur',
    description:
      'Experience the finest multi-cuisine dining in Kotulpur at The Royal Restora, Hotel Abhishek. Royal Biryani, Mughlai, Chinese & Continental dishes in an elegant air-conditioned setting. Book your table now.',
    images: [
      {
        url: '/images/hero-bg.webp',
        width: 1200,
        height: 630,
        alt: 'The Royal Restora — Premium Family Restaurant in Kotulpur, West Bengal',
      },
    ],
  },

  // ── Twitter / X Card ─────────────────────────────────────────────────────
  twitter: {
    card: 'summary_large_image',
    title:
      'The Royal Restora | Best Multi-Cuisine Family Restaurant in Kotulpur',
    description:
      'Royal Dum Biryani, Mughlai Handi Curry, Chinese & Continental — the finest family dining in Kotulpur, West Bengal.',
    images: ['/images/hero-bg.webp'],
  },

  // ── Robots ───────────────────────────────────────────────────────────────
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

  // ── Verification placeholders (add real tokens when ready) ───────────────
  verification: {
    google: 'google-site-verification-token-here',
  },

  // ── App / PWA ────────────────────────────────────────────────────────────
  applicationName: 'The Royal Restora',
  category: 'Restaurant & Food',
};

// ── Structured Data (JSON-LD) ──────────────────────────────────────────────
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    // Restaurant schema
    {
      '@type': 'Restaurant',
      '@id': `${SITE_URL}/#restaurant`,
      name: 'The Royal Restora',
      alternateName: 'দ্যা রয়াল রেস্তোরা',
      description:
        'The Royal Restora is the best multi-cuisine family restaurant in Kotulpur, West Bengal. Serving Royal Dum Biryani, Mughlai Handi Curry, Chinese Chowmein, Continental Pasta and more in a premium air-conditioned ambience.',
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      image: [
        `${SITE_URL}/images/hero-bg.webp`,
        `${SITE_URL}/images/logo.png`,
      ],
      telephone: '+91-9732212758',
      priceRange: '₹₹',
      currenciesAccepted: 'INR',
      paymentAccepted: 'Cash, UPI, Card',
      servesCuisine: [
        'Mughlai',
        'Chinese',
        'Continental',
        'Indian',
        'Biryani',
        'Multi-cuisine',
      ],
      hasMenu: `${SITE_URL}/#menu`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Hotel Abhishek, Floor 1, 2 SH 2',
        addressLocality: 'Kotulpur',
        addressRegion: 'West Bengal',
        postalCode: '722141',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '22.9845',
        longitude: '87.5936',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '08:00',
          closes: '22:30',
        },
      ],
      sameAs: [
        'https://www.facebook.com/royalrestora',
        'https://maps.app.goo.gl/o8N4zKrHtuV87opK7',
      ],
    },
    // LocalBusiness schema
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#localbusiness`,
      name: 'The Royal Restora',
      image: `${SITE_URL}/images/hero-bg.webp`,
      url: SITE_URL,
      telephone: '+91-9732212758',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Hotel Abhishek, Floor 1, 2 SH 2',
        addressLocality: 'Kotulpur',
        addressRegion: 'West Bengal',
        postalCode: '722141',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '22.9845',
        longitude: '87.5936',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday', 'Tuesday', 'Wednesday',
            'Thursday', 'Friday', 'Saturday', 'Sunday',
          ],
          opens: '08:00',
          closes: '22:30',
        },
      ],
    },
    // BreadcrumbList
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Menu',
          item: `${SITE_URL}/#menu`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Reservation',
          item: `${SITE_URL}/#reservation`,
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${hindSiliguri.variable}`}>
      <head>
        {/* ── Structured Data (JSON-LD) ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* ── Geo Meta (local SEO) ── */}
        <meta name="geo.region" content="IN-WB" />
        <meta name="geo.placename" content="Kotulpur, West Bengal, India" />
        <meta name="geo.position" content="22.9845;87.5936" />
        <meta name="ICBM" content="22.9845, 87.5936" />
        {/* ── Language ── */}
        <meta httpEquiv="content-language" content="en-IN" />
        {/* ── Mobile ── */}
        <meta name="theme-color" content="#0b0f19" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="The Royal Restora" />
        {/* ── Favicon / Icons ── */}
        <link rel="icon" href="/images/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
      </head>
      <body className="bg-brand-dark text-slate-100 min-h-screen font-sans antialiased selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
