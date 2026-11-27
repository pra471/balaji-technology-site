import { ChevronDown } from 'lucide-react';
import { homeContent } from '@/content/home';

export function FaqSection() {
  const { heading, intro, items } = homeContent.faq;

  return (
    <section className="bg-ink-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-navy-900">{heading}</h2>
          <p className="mt-3 text-lg text-ink-600">{intro}</p>

          <div className="mt-8 space-y-3">
            {items.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-ink-200 bg-white shadow-card"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 text-base font-semibold text-ink-900 hover:bg-ink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-ink-600 transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-ink-200 px-5 py-4 text-base leading-relaxed text-ink-700">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
