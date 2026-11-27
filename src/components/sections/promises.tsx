import { Card } from '@/components/ui/card';
import { AppIcon } from '@/components/ui/icon';
import { homeContent } from '@/content/home';

export function PromisesSection() {
  const { heading, intro, cards } = homeContent.promises;

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-[65ch]">
          <h2 className="text-3xl font-bold text-navy-900">{heading}</h2>
          <p className="mt-3 text-lg text-ink-600">{intro}</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => (
            <Card
              key={card.title}
              className={`flex h-full flex-col ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700"
                aria-hidden="true"
              >
                <AppIcon name={card.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-ink-900">{card.title}</h3>
              <p className="mt-2 text-base text-ink-700">{card.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
