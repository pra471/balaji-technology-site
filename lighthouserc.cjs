const isPreview = process.env.NEXT_PUBLIC_SITE_PREVIEW !== 'false';

module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run start -- -H 127.0.0.1 -p 3000',
      startServerReadyPattern: 'Ready in',
      url: [
        'http://127.0.0.1:3000/',
        'http://127.0.0.1:3000/services/startup-support',
        'http://127.0.0.1:3000/contact',
      ],
      numberOfRuns: 3,
      settings: {
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
        skipAudits: isPreview ? ['is-crawlable'] : [],
        chromeFlags: '--no-sandbox --headless=new',
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: '.lighthouseci',
    },
  },
};
