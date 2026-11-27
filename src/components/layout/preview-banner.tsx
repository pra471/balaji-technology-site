import { Info } from 'lucide-react';
import { previewBannerCopy } from '@/config/navigation';
import { siteConfig } from '@/config/site';

export function PreviewBanner() {
  if (!siteConfig.isPreview) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Preview notice"
      className="border-b border-info-200 bg-info-50 text-info-900"
    >
      <div className="mx-auto flex max-w-7xl items-start gap-2.5 px-4 py-2.5 text-sm sm:items-center sm:px-6 lg:px-8">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-info-700 sm:mt-0" aria-hidden="true" />
        <p className="leading-snug">{previewBannerCopy}</p>
      </div>
    </div>
  );
}
