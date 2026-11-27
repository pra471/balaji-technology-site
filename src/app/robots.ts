import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { env } from '@/lib/env';

export default function robots(): MetadataRoute.Robots {
  if (siteConfig.isPreview) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  };
}
