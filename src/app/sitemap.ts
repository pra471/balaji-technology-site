import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';

const INDEXABLE_PATHS = [
  '/',
  '/services',
  '/services/training-placement',
  '/services/startup-support',
  '/services/marketing',
  '/services/digitalization',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return INDEXABLE_PATHS.map((path) => ({
    url: `${env.NEXT_PUBLIC_SITE_URL}${path}`,
    lastModified,
  }));
}
