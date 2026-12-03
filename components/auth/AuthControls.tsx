'use client';

import { useSession } from 'next-auth/react';
import { LoginButton } from '@/components/auth/LoginButton';
import { UserAccountMenu } from '@/components/auth/UserAccountMenu';

export function AuthControls() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return <span className="inline-block h-9 w-9 rounded-full bg-brown-50/50" aria-hidden />;
  }

  if (status === 'unauthenticated' || !session?.user) {
    return <LoginButton />;
  }

  return <UserAccountMenu image={session.user.image} />;
}
