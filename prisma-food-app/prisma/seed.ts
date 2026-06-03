
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client/scripts/default-index.js';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.menuItem.createMany({
    data: [
      { name: 'Burger', description: 'Juicy beef burger', price: 120, category: 'Main Course' },
      { name: 'Pizza', description: 'Cheesy margherita', price: 200, category: 'Main Course' },
      { name: 'Pancakes', description: 'Fluffy pancakes', price: 80, category: 'Breakfast' },
      { name: 'Ice Cream', description: 'Vanilla scoop', price: 60, category: 'Dessert' },
    ],
  });
}

main().then(() => prisma.$disconnect());
