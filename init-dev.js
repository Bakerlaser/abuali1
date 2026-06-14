const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    const existing = await prisma.user.findUnique({ where: { email: 'dev@abuali.com' } });
    if (!existing) {
      const dev = await prisma.user.create({
        data: {
          name: 'المطور الأساسي',
          email: 'dev@abuali.com',
          password: 'admin',
          role: 'SUPERADMIN',
        }
      });
      console.log('Created dev user:', dev.email);
    } else {
      console.log('Dev user already exists.');
    }
  } catch (e) {
    console.error(e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
