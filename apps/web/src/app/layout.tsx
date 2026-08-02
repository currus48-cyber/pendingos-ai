import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PendingOS AI',
  description: 'Production-ready SaaS starter — Next.js 15 + NestJS + Prisma',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
