'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Eye, EyeOff, User, Lock, FileText } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/components/ui/ThemeProvider';
import logoBlackCat from '@/assets/images/logo/logo-black-cat.png';
import logoBlueCat from '@/assets/images/logo/logo-blue-cat.png';
import logoOrangeCat from '@/assets/images/logo/logo-orange-cat.png';

const registerSchema = z.object({
  userName: z.string()
    .min(3, 'Tên đăng nhập phải chứa tối thiểu 3 ký tự')
    .max(20, 'Tên đăng nhập không được vượt quá 20 ký tự')
    .regex(/^[a-zA-Z0-9_]+$/, 'Chỉ chứa chữ cái không dấu, chữ số và gạch dưới'),
  fullName: z.string().min(1, 'Vui lòng điền đầy đủ họ và tên'),
  password: z.string().min(8, 'Mật khẩu phải chứa tối thiểu 8 ký tự'),
  confirmPassword: z.string().min(1, 'Vui lòng xác nhận lại mật khẩu'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Mật khẩu xác nhận không trùng khớp',
  path: ['confirmPassword'],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { register: signup, login, error: authError, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const { resolvedTheme, mounted } = useTheme();
  const logoImg = resolvedTheme === 'black' ? logoBlackCat : resolvedTheme === 'blue' ? logoBlueCat : logoOrangeCat;

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setFormError(null);
    try {
      await signup(data.userName, data.fullName, data.password);
      await login(data.userName, data.password, false);
      router.push('/');
      setTimeout(() => {
        if (typeof window !== 'undefined') window.location.href = '/';
      }, 100);
    } catch (err: any) {
      setFormError(err.message || 'Đăng ký không thành công');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-6 select-none">
      <div className="w-full max-w-md bg-white border border-neutral-100 rounded-3xl p-8 shadow-xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <Link href="/" className="w-12 h-12 rounded-2xl overflow-hidden flex items-center justify-center mb-4 shadow-lg shadow-blue-100/50 hover:scale-105 transition-transform duration-300">
            <img src={logoImg.src} alt="Mẹo Việt" className="w-full h-full object-cover" />
          </Link>
          <h2 className="font-sans font-bold text-2xl text-neutral-800 tracking-tight">Tạo tài khoản mới</h2>
          <p className="text-sm text-neutral-400 font-sans mt-1.5">Trở thành một phần của cộng đồng Mẹo Việt</p>
        </div>

        {/* Form Error Callouts */}
        {(formError || authError) && (
          <div className="mb-5 bg-red-50 text-red-600 text-xs py-3 px-4 rounded-xl border border-red-100 font-sans font-medium whitespace-pre-line">
            {formError || authError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Full Name Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans font-bold text-neutral-600">Họ tên</label>
            <div className="relative">
              <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-neutral-400" />
              <input
                type="text"
                {...register('fullName')}
                placeholder="Nhập họ và tên đầy đủ"
                className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-blue-500 rounded-xl pl-11 pr-4 py-2.5 text-sm text-neutral-800 focus:outline-none transition-all duration-300 font-sans"
              />
            </div>
            {errors.fullName && <p className="text-red-500 text-[11px] font-sans font-medium">{errors.fullName.message}</p>}
          </div>

          {/* Username Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans font-bold text-neutral-600">Tên đăng nhập</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-neutral-400" />
              <input
                type="text"
                {...register('userName')}
                placeholder="Ví dụ: nguyen_van_a (từ 3 ký tự)"
                className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-blue-500 rounded-xl pl-11 pr-4 py-2.5 text-sm text-neutral-800 focus:outline-none transition-all duration-300 font-sans"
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
                placeholder="Tối thiểu 8 ký tự"
                className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-blue-500 rounded-xl pl-11 pr-11 py-2.5 text-sm text-neutral-800 focus:outline-none transition-all duration-300 font-sans"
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

          {/* Confirm Password Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans font-bold text-neutral-600">Nhập lại mật khẩu</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-neutral-400" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                {...register('confirmPassword')}
                placeholder="Xác nhận lại mật khẩu"
                className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-blue-500 rounded-xl pl-11 pr-11 py-2.5 text-sm text-neutral-800 focus:outline-none transition-all duration-300 font-sans"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 cursor-pointer"
              >
                {showConfirmPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
            {errors.confirmPassword && <p className="text-red-500 text-[11px] font-sans font-medium">{errors.confirmPassword.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-sans font-bold text-sm shadow-md shadow-blue-100 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {loading ? 'Đang tạo tài khoản...' : 'Đăng ký'}
          </button>
        </form>

        {/* Login redirect link */}
        <p className="text-center text-xs text-neutral-500 font-sans mt-6">
          Đã có tài khoản?{' '}
          <Link href="/login" className="text-blue-600 font-bold hover:underline">
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </div>
  );
}
