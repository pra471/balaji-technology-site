import type { SocialLink } from '@/config/site';

export function SocialLinksList({
  links,
  tone = 'light',
  className = '',
}: {
  links: readonly SocialLink[];
  tone?: 'light' | 'dark';
  className?: string;
}) {
  if (links.length === 0) return null;

  const linkClass =
    tone === 'dark'
      ? 'text-navy-100 hover:text-white focus-visible:outline-white'
      : 'text-navy-900 hover:text-navy-600 focus-visible:outline-navy-600';

  return (
    <ul aria-label="Social links" className={`flex flex-wrap gap-x-4 gap-y-1 ${className}`.trim()}>
      {links.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${linkClass}`}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
