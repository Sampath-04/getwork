'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthForm } from '@/components/auth/AuthForm';
import { authApi } from '@/lib/api/authApi';
import { useAuthStore } from '@/lib/store/authStore';
import { SignupCredentials } from '@/types';
import toast from 'react-hot-toast';

export default function SignupPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (credentials: SignupCredentials) => {
    setIsLoading(true);
    try {
      const response = await authApi.signup(credentials);
      setAuth(response.user, response.token);
      toast.success('Account created successfully!');
      router.push('/dashboard');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Signup failed. Please try again.';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <AuthForm type="signup" onSubmit={handleSignup} isLoading={isLoading} />
    </div>
  );
}

