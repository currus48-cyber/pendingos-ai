import { PrismaClient, Role, TaskStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@pendingos.dev' },
    update: {},
    create: { email: 'admin@pendingos.dev', name: 'Admin', password, role: Role.ADMIN },
  });

  await prisma.task.createMany({
    data: [
      { title: 'Welcome to PendingOS', description: 'Your first task', status: TaskStatus.DONE, userId: admin.id },
      { title: 'Set up environment', description: 'Configure .env', status: TaskStatus.IN_PROGRESS, userId: admin.id },
      { title: 'Ship the SaaS', description: 'Go to production', status: TaskStatus.PENDING, userId: admin.id },
    ],
    skipDuplicates: true,
  });

  console.log('Seed complete. Login: admin@pendingos.dev / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
