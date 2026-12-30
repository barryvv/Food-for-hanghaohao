import fs from 'node:fs';
import path from 'node:path';

import type { GetServerSideProps } from 'next';

/**
 * Expo static export writes public/index.html. Next would otherwise own `/`
 * with its own 404, so we stream that file for the home route.
 */
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const filePath = path.join(process.cwd(), 'public', 'index.html');
  const html = fs.readFileSync(filePath, 'utf8');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.write(html);
  res.end();
  return { props: {} };
};

export default function Home() {
  return null;
}
