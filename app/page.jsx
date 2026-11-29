import HomePage from './content/home';

export const metadata = {
  title: 'Styly — Your Personal Style Assistant',
  description:
    'Discover outfits that feel uniquely you with Styly, your AI-powered personal style assistant.',
  alternates: { canonical: '/' },
  openGraph: { title: 'Styly — Your Personal Style Assistant', url: '/' },
};

export default function Home() {
  return (
    <main id="main-content" className="page-content">
      <HomePage />
    </main>
  );
}
