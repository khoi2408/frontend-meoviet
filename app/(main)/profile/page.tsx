'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useUpdateProfileMutation } from '@/hooks/mutations/useUpdateProfileMutation';
import { useChangePasswordMutation } from '@/hooks/mutations/useChangePasswordMutation';
import { MediaService } from '@/services/media.service';
import { UserAvatar } from '@/components/ui/UserAvatar';
import {
  User,
  KeyRound,
  Calendar,
  Shield,
  Camera,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
} from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const { currentUser, isAuthenticated, loading: authLoading } = useAuth();
  
  const updateProfileMutation = useUpdateProfileMutation();
  const changePasswordMutation = useChangePasswordMutation();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Profile fields state
  const [fullName, setFullName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  
  // Password fields state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password visibility
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  // Upload state
  const [isAvatarUploading, setIsAvatarUploading] = useState(false);

  // Status alerts
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Sync state with current user once loaded
  useEffect(() => {
    if (currentUser) {
      setFullName(currentUser.fullName || '');
      setAvatarUrl(currentUser.avatarUrl || null);
    }
  }, [currentUser]);

  // Route protection
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login?redirect=/profile');
    }
  }, [authLoading, isAuthenticated, router]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setProfileError(null);
    setProfileSuccess(null);
    setIsAvatarUploading(true);

    try {
      const uploadRes = await MediaService.uploadAvatar(file);
      setAvatarUrl(uploadRes.url);
      setProfileSuccess('Ảnh đại diện đã được tải lên thành công! Nhấn "Lưu hồ sơ" để lưu thay đổi.');
    } catch (err: any) {
      console.error('Avatar upload error:', err);
      setProfileError(err.message || 'Lỗi khi tải ảnh đại diện lên.');
    } finally {
      setIsAvatarUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);
    setProfileSuccess(null);

    if (!fullName.trim()) {
      setProfileError('Họ và tên không được để trống.');
      return;
    }

    if (fullName.trim().length < 2) {
      setProfileError('Họ và tên phải từ 2 ký tự trở lên.');
      return;
    }

    try {
      await updateProfileMutation.mutateAsync({
        fullName: fullName.trim(),
        avatarUrl,
      });
      setProfileSuccess('Hồ sơ của bạn đã được cập nhật thành công!');
    } catch (err: any) {
      console.error('Update profile error:', err);
      const serverMsg = err.response?.data?.message;
      setProfileError(
        Array.isArray(serverMsg) ? serverMsg[0] : serverMsg || err.message || 'Cập nhật hồ sơ thất bại.'
      );
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(null);

    if (!currentPassword) {
      setPasswordError('Vui lòng nhập mật khẩu hiện tại.');
      return;
    }

    if (!newPassword) {
      setPasswordError('Vui lòng nhập mật khẩu mới.');
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError('Mật khẩu mới phải từ 8 ký tự trở lên.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Mật khẩu xác nhận không trùng khớp.');
      return;
    }

    try {
      await changePasswordMutation.mutateAsync({
        currentPassword,
        newPassword,
      });
      setPasswordSuccess('Đổi mật khẩu thành công!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      console.error('Change password error:', err);
      const serverMsg = err.response?.data?.message;
      setPasswordError(
        Array.isArray(serverMsg) ? serverMsg[0] : serverMsg || err.message || 'Đổi mật khẩu thất bại.'
      );
    }
  };

  if (authLoading || !currentUser) {
    return (
      <div className="min-h-[calc(100vh-6rem)] bg-neutral-50 dark:bg-[#161C24] py-8 px-4 md:px-6 animate-pulse">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb Skeleton */}
          <div className="flex items-center gap-2 mb-6">
            <div className="h-4 w-16 bg-neutral-200 dark:bg-neutral-800 rounded-lg" />
            <span className="text-neutral-300 dark:text-neutral-700 select-none">/</span>
            <div className="h-4 w-28 bg-neutral-200 dark:bg-neutral-800 rounded-lg" />
          </div>

          {/* Title Skeleton */}
          <div className="h-8 w-60 bg-neutral-200 dark:bg-neutral-800 rounded-xl mb-8" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Summary Card Skeleton */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-[#212B36] rounded-3xl border border-neutral-100 dark:border-gray-800/80 p-6 shadow-sm flex flex-col items-center">
                {/* Avatar circle */}
                <div className="w-28 h-28 rounded-full bg-neutral-250 dark:bg-neutral-800 mb-4" />
                {/* Name */}
                <div className="h-5 w-32 bg-neutral-200 dark:bg-neutral-800 rounded-lg mb-2" />
                {/* Username */}
                <div className="h-4 w-24 bg-neutral-200 dark:bg-neutral-800 rounded-lg mb-4" />
                {/* Role badge */}
                <div className="h-6 w-28 bg-neutral-200 dark:bg-neutral-800 rounded-full" />
              </div>
            </div>

            {/* Right Column: Edit Profile & Password Cards Skeleton */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              {/* Profile Card Skeleton */}
              <div className="bg-white dark:bg-[#212B36] rounded-3xl border border-neutral-100 dark:border-gray-800/80 p-6 md:p-8 shadow-sm space-y-6">
                <div className="h-5 w-40 bg-neutral-250 dark:bg-neutral-800 rounded-lg pb-1" />
                <div className="space-y-2">
                  <div className="h-4 w-20 bg-neutral-250 dark:bg-neutral-800 rounded-lg" />
                  <div className="h-12 w-full bg-neutral-100 dark:bg-neutral-800/40 rounded-2xl" />
                </div>
                <div className="space-y-2">
                  <div className="h-4 w-28 bg-neutral-250 dark:bg-neutral-800 rounded-lg" />
                  <div className="h-12 w-full bg-neutral-100 dark:bg-neutral-800/40 rounded-2xl" />
                </div>
                <div className="h-11 w-32 bg-neutral-250 dark:bg-neutral-850 rounded-2xl mt-4" />
              </div>

              {/* Password Card Skeleton */}
              <div className="bg-white dark:bg-[#212B36] rounded-3xl border border-neutral-100 dark:border-gray-800/80 p-6 md:p-8 shadow-sm space-y-6">
                <div className="h-5 w-32 bg-neutral-250 dark:bg-neutral-800 rounded-lg pb-1" />
                <div className="space-y-2">
                  <div className="h-4 w-28 bg-neutral-250 dark:bg-neutral-800 rounded-lg" />
                  <div className="h-12 w-full bg-neutral-100 dark:bg-neutral-800/40 rounded-2xl" />
                </div>
                <div className="space-y-2">
                  <div className="h-4 w-24 bg-neutral-250 dark:bg-neutral-800 rounded-lg" />
                  <div className="h-12 w-full bg-neutral-100 dark:bg-neutral-800/40 rounded-2xl" />
                </div>
                <div className="h-11 w-36 bg-neutral-250 dark:bg-neutral-850 rounded-2xl mt-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const joinDate = currentUser.createdAt
    ? new Date(currentUser.createdAt).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : 'Chưa cập nhật';

  return (
    <div className="min-h-[calc(100vh-6rem)] bg-bg-page py-8 px-4 md:px-6 transition-colors duration-200">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-bold font-sans text-text-sub mb-4">
          <Link href="/" className="hover:text-primary transition-colors duration-200">
            Trang chủ
          </Link>
          <span className="select-none text-neutral-300 dark:text-neutral-700">/</span>
          <span className="text-text-sub font-extrabold">Thiết lập tài khoản</span>
        </nav>

        <h1 className="text-2xl md:text-3xl font-extrabold text-text-main font-sans mb-8">
          Thiết lập tài khoản
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Summary Card */}
          <div className="lg:col-span-1">
            <div className="bg-bg-card rounded-3xl border border-border-custom p-6 shadow-sm text-center flex flex-col items-center top-24 transition-colors duration-200">
              <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
                <UserAvatar
                  fullName={currentUser.fullName}
                  avatarUrl={avatarUrl}
                  size="xl"
                  className="w-28 h-28 border-4 border-white dark:border-neutral-800 shadow-md transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Camera className="w-7 h-7 text-white" />
                </div>
                {isAvatarUploading && (
                  <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center">
                    <Loader2 className="w-7 h-7 text-white animate-spin" />
                  </div>
                )}
              </div>
              <input
                id="profile-avatar-input"
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />

              <h2 className="text-lg font-bold text-text-main font-sans mt-4">
                {currentUser.fullName}
              </h2>
              <p className="text-sm text-text-sub font-mono mt-1">
                @{currentUser.userName}
              </p>

              {/* Role badge */}
              <div className="mt-3 flex items-center gap-1.5 bg-primary/10 text-primary border border-primary/25 px-3 py-1 rounded-full text-xs font-bold font-sans">
                <Shield className="w-3.5 h-3.5" />
                <span>{currentUser.role === 'ADMIN' ? 'Quản trị viên' : 'Thành viên'}</span>
              </div>

            </div>
          </div>

          {/* Right Column: Edit Profile & Change Password Form */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Profile Form Card */}
            <div className="bg-bg-card rounded-3xl border border-border-custom p-6 md:p-8 shadow-sm transition-colors duration-200">
              <div className="flex items-center gap-2.5 border-b border-border-custom pb-4 mb-6">
                <User className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-extrabold text-text-main font-sans">
                  Thông tin cá nhân
                </h3>
              </div>

              {profileSuccess && (
                <div className="flex items-start gap-2 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400 p-4 rounded-2xl mb-6 text-sm font-sans">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{profileSuccess}</span>
                </div>
              )}

              {profileError && (
                <div className="flex items-start gap-2 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-2xl mb-6 text-sm font-sans">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{profileError}</span>
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="profile-fullName-input" className="text-xs font-bold text-text-sub uppercase tracking-wider font-sans">
                    Họ và tên
                  </label>
                  <input
                    id="profile-fullName-input"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nhập họ và tên của bạn"
                    className="w-full bg-gray-50/50 dark:bg-neutral-800/40 border border-border-custom px-4 py-3 rounded-2xl focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 text-sm font-sans font-medium text-text-main"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-sub uppercase tracking-wider font-sans block">
                    Tên đăng nhập (Chỉ đọc)
                  </label>
                  <input
                    type="text"
                    disabled
                    value={currentUser.userName}
                    className="w-full bg-neutral-100 dark:bg-neutral-800/50 border border-border-custom px-4 py-3 rounded-2xl text-sm font-mono text-neutral-500 dark:text-neutral-500 cursor-not-allowed select-none"
                  />
                </div>

                <button
                  id="profile-save-btn"
                  type="submit"
                  disabled={updateProfileMutation.isPending}
                  className="bg-primary hover:bg-primary-hover disabled:bg-primary/60 text-white font-sans font-bold text-sm px-6 py-3 rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg disabled:shadow-none flex items-center justify-center gap-2 cursor-pointer"
                >
                  {updateProfileMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Lưu hồ sơ</span>
                </button>
              </form>
            </div>

            {/* Change Password Card */}
            <div className="bg-bg-card rounded-3xl border border-border-custom p-6 md:p-8 shadow-sm transition-colors duration-200">
              <div className="flex items-center gap-2.5 border-b border-border-custom pb-4 mb-6">
                <KeyRound className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-extrabold text-text-main font-sans">
                  Đổi mật khẩu
                </h3>
              </div>

              {passwordSuccess && (
                <div className="flex items-start gap-2 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400 p-4 rounded-2xl mb-6 text-sm font-sans">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{passwordSuccess}</span>
                </div>
              )}

              {passwordError && (
                <div className="flex items-start gap-2 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-2xl mb-6 text-sm font-sans">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{passwordError}</span>
                </div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-6">
                {/* Current Password */}
                <div className="space-y-2">
                  <label htmlFor="profile-currentPassword-input" className="text-xs font-bold text-text-sub uppercase tracking-wider font-sans">
                    Mật khẩu hiện tại
                  </label>
                  <div className="relative">
                    <input
                      id="profile-currentPassword-input"
                      type={showCurrentPass ? 'text' : 'password'}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Nhập mật khẩu hiện tại"
                      className="w-full bg-gray-50/50 dark:bg-neutral-800/40 border border-border-custom pl-4 pr-11 py-3 rounded-2xl focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 text-sm font-sans font-medium text-text-main"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPass(!showCurrentPass)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-gray-200 transition-colors"
                    >
                      {showCurrentPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* New Password */}
                <div className="space-y-2">
                  <label htmlFor="profile-newPassword-input" className="text-xs font-bold text-text-sub uppercase tracking-wider font-sans">
                    Mật khẩu mới
                  </label>
                  <div className="relative">
                    <input
                      id="profile-newPassword-input"
                      type={showNewPass ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Nhập mật khẩu mới (tối thiểu 8 ký tự)"
                      className="w-full bg-gray-50/50 dark:bg-neutral-800/40 border border-border-custom pl-4 pr-11 py-3 rounded-2xl focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 text-sm font-sans font-medium text-text-main"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPass(!showNewPass)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-gray-200 transition-colors"
                    >
                      {showNewPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <label htmlFor="profile-confirmPassword-input" className="text-xs font-bold text-text-sub uppercase tracking-wider font-sans">
                    Xác nhận mật khẩu mới
                  </label>
                  <div className="relative">
                    <input
                      id="profile-confirmPassword-input"
                      type={showConfirmPass ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Xác nhận lại mật khẩu mới"
                      className="w-full bg-gray-50/50 dark:bg-neutral-800/40 border border-border-custom pl-4 pr-11 py-3 rounded-2xl focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 text-sm font-sans font-medium text-text-main"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass(!showConfirmPass)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-gray-200 transition-colors"
                    >
                      {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  id="profile-changePassword-btn"
                  type="submit"
                  disabled={changePasswordMutation.isPending}
                  className="bg-neutral-800 dark:bg-neutral-800 hover:bg-neutral-900 dark:hover:bg-neutral-700 border border-border-custom text-white font-sans font-bold text-sm px-6 py-3 rounded-2xl transition-all duration-300 shadow-xs hover:shadow-md disabled:shadow-none flex items-center justify-center gap-2 cursor-pointer"
                >
                  {changePasswordMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Đổi mật khẩu</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
