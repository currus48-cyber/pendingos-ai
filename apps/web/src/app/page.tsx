import Link from 'next/link';
import { Button } from '@pending-os/ui';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8 text-center">
      <div className="space-y-4">
        <h1 className="text-5xl font-bold tracking-tight">PendingOS AI</h1>
        <p className="max-w-xl text-muted-foreground">
          A production-ready SaaS monorepo. Next.js 15, NestJS, Prisma, PostgreSQL, Turborepo.
        </p>
      </div>
      <div className="flex gap-4">
        <Link href="/login">
          <Button>Sign in</Button>
        </Link>
        <Link href="/register">
          <Button variant="outline">Create account</Button>
        </Link>
      </div>
    </main>
  );
}
