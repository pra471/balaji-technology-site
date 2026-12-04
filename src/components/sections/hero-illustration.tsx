import Image from 'next/image';
import type { ServiceIconName } from '@/config/navigation';
import { homeServicesCards } from '@/content/home';

export type IllustrationKey = 'training' | 'startup' | 'marketing' | 'digitalization';

const illustrationPaths: Record<IllustrationKey, string> = {
  training: '/illustrations/training.svg',
  startup: '/illustrations/startup.svg',
  marketing: '/illustrations/marketing.svg',
  digitalization: '/illustrations/digitalization.svg',
};

/** Decorative hero illustration paired with the adjacent heading and copy. */
export function HeroIllustration({ name }: { name: IllustrationKey }) {
  return (
    <div
      className="hidden lg:flex lg:items-center lg:justify-center"
      aria-hidden="true"
      data-illustration={name}
    >
      <Image
        src={illustrationPaths[name]}
        alt=""
        width={400}
        height={280}
        unoptimized
        loading="lazy"
        className="h-auto max-h-[380px] w-full max-w-[520px] object-contain"
      />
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
            data-illustration={service.id}
          >
            <div className="flex h-[120px] w-full items-center justify-center">
              <Image
                src={illustrationPaths[service.id]}
                alt=""
                width={400}
                height={280}
                unoptimized
                loading="lazy"
                className="h-[120px] w-auto object-contain"
              />
            </div>
            <span className="text-center text-sm font-semibold text-ink-700">
              {serviceShortTitles[service.icon]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
