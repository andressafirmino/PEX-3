import bcrypt from 'bcrypt';
import { PrismaClient } from '../generated/prisma/client'; 
import { PrismaPg } from '@prisma/adapter-pg'; 
import { Pool } from 'pg';
import "dotenv/config";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL não está definida no ambiente.');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ 
  adapter,
  log: [],
});

async function main() {
  const hashedPassword = await bcrypt.hash("adminpassword", 10);

  const admin = await prisma.users.create({
    data: {
      user: "admin",
      password: hashedPassword,
      role: "admin"
    }
  })

  console.log('Admin user criado:', admin);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
