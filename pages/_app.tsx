import type { AppProps } from 'next/app';

/** Minimal App shell — Expo owns the UI in public/*.html. */
export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
