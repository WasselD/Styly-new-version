import { notFound } from 'next/navigation';
import HomePage from '../content/home';
import AboutPage from '../content/about';
import ContactPage from '../content/contact';
import HowItWorkPage from '../content/how-it-work';
import ServicePage from '../content/service';
import CreateAccountPage from '../content/create-account';

const pages = {
  home: {
    component: HomePage,
    title: 'Styly — Your Personal Style Assistant',
    description:
      'Get trendy outfit recommendations tailored to your body type and personal style.',
  },
  about: {
    component: AboutPage,
    title: 'About Styly',
    description: 'Meet Styly and learn how we make dressing well effortless.',
  },
  contact: {
    component: ContactPage,
    title: 'Contact Styly',
    description: 'Get in touch with the Styly team in Manouba, Tunisia.',
  },
  'how-it-work': {
    component: HowItWorkPage,
    title: 'How Styly Works',
    description:
      'See how Styly helps you discover outfits and define your personal style.',
  },
  service: {
    component: ServicePage,
    title: 'Styly Services',
    description:
      'Explore Styly packages and find the right personal styling experience.',
  },
  'create-account': {
    component: CreateAccountPage,
    title: 'Create Your Styly Account',
    description:
      'Create an account and start discovering your personal style.',
  },
};

export function generateStaticParams() {
  return Object.keys(pages)
    .filter((slug) => slug !== 'home')
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = pages[slug];

  if (!page) return { title: 'Page not found' };

  const url = slug === 'home' ? '/' : `/${slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = pages[slug];

  if (!page) notFound();

  const Content = page.component;
  return (
    <main id="main-content" className="page-content">
      <Content />
    </main>
  );
}
