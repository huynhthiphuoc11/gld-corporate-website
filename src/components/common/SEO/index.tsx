import { Metadata } from 'next';

interface SEOProps {
  title?: string;
  description?: string;
  ogImage?: string;
}

export function generateSEOMetadata({
  title = 'GLD Corporate Website',
  description = 'GLD Corporate Website',
  ogImage = '/og-image.jpg',
}: SEOProps = {}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

