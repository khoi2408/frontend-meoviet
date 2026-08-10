'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Eye, EyeOff, User, Lock } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/components/ui/ThemeProvider';
import logoBlackCat from '@/assets/images/logo/logo-black-cat.png';
import logoBlueCat from '@/assets/images/logo/logo-blue-cat.png';
import logoOrangeCat from '@/assets/images/logo/logo-orange-cat.png';

const loginSchema = z.object({
  userName: z.string().min(1, 'Vui lòng nhập tên đăng nhập'),
  password: z.string().min(1, 'Vui lòng nhập mật khẩu'),
  remember: z.boolean(),
});

type LoginFormValues = {
  userName: string;
  password: string;
  remember: boolean;
};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, error: authError, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const { resolvedTheme, mounted } = useTheme();
  const logoImg = resolvedTheme === 'black' ? logoBlackCat : resolvedTheme === 'blue' ? logoBlueCat : logoOrangeCat;

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { userName: '', password: '', remember: false },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setFormError(null);
    try {
      await login(data.userName, data.password, data.remember);
      const redirect = searchParams ? (searchParams.get('redirect') || '/') : '/';
      router.push(redirect);
      // Fast refresh to sync auth state
      setTimeout(() => {
        if (typeof window !== 'undefined') window.location.href = redirect;
      }, 100);
    } catch (err: any) {
      setFormError(err.message || 'Đăng nhập không thành công');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-6 select-none">
      <div className="w-full max-w-md bg-white border border-neutral-100 rounded-3xl p-8 shadow-xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <Link href="/" className="w-12 h-12 rounded-2xl overflow-hidden flex items-center justify-center mb-4 shadow-lg shadow-blue-100/50 hover:scale-105 transition-transform duration-300">
            <img src={logoImg.src} alt="Mẹo Việt" className="w-full h-full object-cover" />
          </Link>
          <h2 className="font-sans font-bold text-2xl text-neutral-800 tracking-tight">Chào mừng trở lại</h2>
          <p className="text-sm text-neutral-400 font-sans mt-1.5">Khám phá các mẹo Việt bổ ích hôm nay</p>
        </div>

        {/* Form Error Callouts */}
        {(formError || authError) && (
          <div className="mb-5 bg-red-50 text-red-600 text-xs py-3 px-4 rounded-xl border border-red-100 font-sans font-medium whitespace-pre-line">
            {formError || authError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Username Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans font-bold text-neutral-600">Tên đăng nhập</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-neutral-400" />
              <input
                type="text"
                {...register('userName')}
                placeholder="Nhập tên đăng nhập của bạn"
                className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-blue-500 rounded-xl pl-11 pr-4 py-3 text-sm text-neutral-800 focus:outline-none transition-all duration-300 font-sans"
              />
            </div>
            {errors.userName && <p className="text-red-500 text-[11px] font-sans font-medium">{errors.userName.message}</p>}
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans font-bold text-neutral-600">Mật khẩu</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-neutral-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                placeholder="Nhập mật khẩu"
                className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-blue-500 rounded-xl pl-11 pr-11 py-3 text-sm text-neutral-800 focus:outline-none transition-all duration-300 font-sans"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-[11px] font-sans font-medium">{errors.password.message}</p>}
          </div>

          {/* Remember me & Forget Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs text-neutral-600 font-sans font-medium cursor-pointer">
              <input
                type="checkbox"
                {...register('remember')}
                className="rounded border-neutral-300 text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
              />
              <span>Duy trì đăng nhập</span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-sans font-bold text-sm shadow-md shadow-blue-100 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {loading ? 'Đang xử lý...' : 'Đăng nhập'}
          </button>
        </form>

        {/* Register suggestion */}
        <p className="text-center text-xs text-neutral-500 font-sans mt-6">
          Chưa có tài khoản?{' '}
          <Link href="/register" className="text-blue-600 font-bold hover:underline">
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center font-sans text-neutral-500 text-sm">
        Đang tải trang đăng nhập...
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
