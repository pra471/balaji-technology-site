import type { ServiceIconName } from '@/config/navigation';
import { homeServicesCards } from '@/content/home';

export type IllustrationKey = 'training' | 'startup' | 'marketing' | 'digitalization';

const illustrationFileNames: Record<IllustrationKey, string> = {
  training: 'training.svg',
  startup: 'startup.svg',
  marketing: 'marketing.svg',
  digitalization: 'digitalization.svg',
};

/**
 * Empty placeholder box matching DESIGN.md §5 dimensions and position until
 * unDraw SVGs are placed in /public/illustrations/.
 */
export function HeroIllustration({ name }: { name: IllustrationKey }) {
  return (
    <div
      className="hidden lg:flex lg:items-center lg:justify-center"
      aria-hidden="true"
      data-illustration-placeholder={illustrationFileNames[name]}
    >
      <div className="h-[340px] w-full max-w-[520px] max-h-[380px] rounded-xl border border-dashed border-navy-200 bg-white/70" />
    </div>
  );
}

const serviceShortTitles: Record<ServiceIconName, string> = {
  GraduationCap: 'Training & Placement',
  Rocket: 'Startup Support',
  Megaphone: 'Marketing Support',
  Store: 'Digitalization',
};

export function HomeServicesComposition() {
  return (
    <div className="hidden lg:flex lg:items-center lg:justify-center" aria-hidden="true">
      <div className="grid w-full max-w-[520px] grid-cols-2 gap-4">
        {homeServicesCards.map((service) => (
          <div
            key={service.id}
            className="flex flex-col items-center justify-center gap-3 rounded-xl border border-ink-200 bg-white p-5 shadow-card"
            data-illustration-placeholder={illustrationFileNames[service.id]}
          >
            <div className="h-[120px] w-full rounded-lg border border-dashed border-navy-200 bg-navy-50/50" />
            <span className="text-center text-sm font-semibold text-ink-700">
              {serviceShortTitles[service.icon]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
