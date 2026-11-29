import './globals.css';
import SiteHeader from './components/site-header';
import SiteFooter from './components/site-footer';
import PageEnhancements from './components/page-enhancements';
import BackToTop from './components/back-to-top';

export const metadata = {
  metadataBase: new URL('https://styly.tn'),
  title: {
    default: 'Styly — Your Personal Style Assistant',
    template: '%s | Styly',
  },
  description:
    'Discover outfits that feel uniquely you with Styly, your personal style assistant.',
  openGraph: {
    siteName: 'Styly',
    type: 'website',
    locale: 'en_US',
  },
  icons: { icon: '/assets/logo.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[#fafafa] text-[#0d0b0c] antialiased">
        <SiteHeader />
        <PageEnhancements />
        {children}
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
