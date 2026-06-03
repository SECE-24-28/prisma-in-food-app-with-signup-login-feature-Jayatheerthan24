'use server'
import { prisma } from '@/lib/db';
import { redirect } from 'next/navigation';

export async function signup(formData: FormData) {
  const username = formData.get('username') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  await prisma.user.create({ data: { username, email, password } });
  redirect('/login');
}
