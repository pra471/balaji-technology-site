import Link from 'next/link';
import type { LegalBullet, LegalSection } from '@/content/legal';

function BulletList({ items }: { items: readonly LegalBullet[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6">
      {items.map((bullet) => (
        <li key={bullet.label ? `${bullet.label}-${bullet.text}` : bullet.text}>
          {bullet.label ? (
            <strong className="font-semibold text-ink-900">{bullet.label}</strong>
          ) : null}{' '}
          {bullet.text}
        </li>
      ))}
    </ul>
  );
}

export function LegalMetadataCard({
  items,
}: {
  items: readonly { readonly label: string; readonly value: string }[];
}) {
  return (
    <dl className="grid gap-3 rounded-xl border border-ink-200 bg-ink-50 p-5 text-sm sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="font-semibold text-ink-900">{item.label}</dt>
          <dd className="mt-0.5 text-ink-700">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LegalSections({ sections }: { sections: readonly LegalSection[] }) {
  return (
    <div className="space-y-8 text-base leading-relaxed text-ink-700">
      {sections.map((section) => (
        <section key={section.heading} className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">{section.heading}</h2>

          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {section.link ? (
            <p>
              {section.link.before}
              <Link
                href={section.link.href}
                className="font-semibold text-navy-900 underline underline-offset-4 hover:text-navy-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
              >
                {section.link.label}
              </Link>
              {section.link.after}
            </p>
          ) : null}

          {section.bullets ? <BulletList items={section.bullets} /> : null}

          {section.numberedSteps ? (
            <ol className="list-decimal space-y-2 pl-6">
              {section.numberedSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ) : null}

          {section.subsections?.map((sub) => (
            <div key={sub.heading} className="space-y-2 pt-2">
              <h3 className="text-lg font-semibold text-ink-900">{sub.heading}</h3>
              {sub.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {sub.bullets ? <BulletList items={sub.bullets} /> : null}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
