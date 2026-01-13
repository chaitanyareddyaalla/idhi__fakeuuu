import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';

export const useAuth = () => {
  const router = useRouter();
  const authStore = useAuthStore();

  useEffect(() => {
    authStore.loadFromStorage();
  }, []);

  return {
    ...authStore,
    isLoggedIn: authStore.isAuthenticated,
    requireAuth: (redirectTo: string = '/auth/login') => {
      if (!authStore.isAuthenticated) {
        router.push(redirectTo);
      }
    }
  };
};
