'use server'
import { prisma } from '@/lib/db';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const user = await prisma.user.findFirst({ where: { email, password } });

  if (!user) throw new Error('Invalid email or password.');

  const cookieStore = await cookies();
  cookieStore.set('userEmail', email);
  redirect('/');
}
