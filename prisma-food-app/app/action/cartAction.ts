'use server'
import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function addToCart(itemId: number) {
  const existing = await prisma.cart.findFirst({ where: { itemId } });

  if (existing) {
    await prisma.cart.update({ where: { id: existing.id }, data: { quantity: { increment: 1 } } });
  } else {
    await prisma.cart.create({ data: { itemId, quantity: 1 } });
  }
  revalidatePath('/cart');
}

export async function getCartItems() {
  return prisma.cart.findMany({ include: { item: true }, orderBy: { id: 'desc' } });
}

export async function removeFromCart(id: number) {
  await prisma.cart.delete({ where: { id } });
  revalidatePath('/cart');
}
