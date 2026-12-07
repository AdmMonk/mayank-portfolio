import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mayank Tiwari | AI/ML Engineer',
  description: 'Mayank Tiwari — AI/ML Engineer building intelligent, production-ready systems across Generative AI, computer vision, NLP and MLOps.',
  metadataBase: new URL('https://mayanktiwari.dev'),
  openGraph: {
    title: 'Mayank Tiwari | AI/ML Engineer',
    description: 'Building intelligent systems that move from experimentation to real-world impact.',
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
