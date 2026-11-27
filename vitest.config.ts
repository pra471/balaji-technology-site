import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    globals: false,
    passWithNoTests: true,
    env: {
      NEXT_PUBLIC_SITE_URL: 'http://localhost:3000',
      NEXT_PUBLIC_SITE_PREVIEW: 'true',
      EMAIL_TRANSPORT: 'console',
      EMAIL_FROM: 'onboarding@resend.dev',
      TEAM_INBOX_EMAIL: 'team@example.com',
      SEND_CONFIRMATION_EMAIL: 'false',
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: '1x00000000000000000000AA',
      TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA',
      NEXT_PUBLIC_MAX_PRESENTATION_MB: '4',
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'server-only': path.resolve(__dirname, './tests/unit/server-only-stub.ts'),
    },
  },
});
