'use client';

import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
}

export function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Xác nhận',
  cancelText = 'Hủy bỏ',
  type = 'info',
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  const typeStyles = {
    danger: {
      iconBg: 'bg-red-50 dark:bg-red-950/20',
      iconColor: 'text-red-600 dark:text-red-400',
      border: 'border-red-100 dark:border-red-900/30',
      confirmBtn: 'bg-red-600 hover:bg-red-700 text-white hover:-translate-y-0.5 shadow-md shadow-red-100 dark:shadow-none',
    },
    warning: {
      iconBg: 'bg-amber-50 dark:bg-amber-950/20',
      iconColor: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-100 dark:border-amber-900/30',
      confirmBtn: 'bg-amber-500 hover:bg-amber-600 text-white hover:-translate-y-0.5 shadow-md shadow-amber-100 dark:shadow-none',
    },
    info: {
      iconBg: 'bg-blue-50 dark:bg-blue-950/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-100 dark:border-blue-900/30',
      confirmBtn: 'bg-blue-600 hover:bg-blue-700 text-white hover:-translate-y-0.5 shadow-md shadow-blue-100 dark:shadow-none',
    },
  };

  const styles = typeStyles[type];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Modal Card */}
      <div className="relative bg-white dark:bg-[#212B36] border border-neutral-100 dark:border-gray-800 rounded-3xl w-full max-w-sm p-6 shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col transition-colors duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 rounded-xl transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="flex flex-col items-center text-center mt-2">
          {/* Icon */}
          <div className={`w-12 h-12 rounded-2xl ${styles.iconBg} ${styles.border} border flex items-center justify-center ${styles.iconColor} mb-4`}>
            <AlertTriangle className="w-5 h-5" />
          </div>

          <h3 className="font-sans font-bold text-base text-neutral-800 dark:text-white leading-snug">
            {title}
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 font-sans mt-2.5 leading-relaxed">
            {message}
          </p>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 bg-neutral-50 hover:bg-neutral-100/80 dark:bg-neutral-800/40 dark:hover:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 rounded-xl font-sans font-semibold text-xs transition-all duration-300 cursor-pointer text-center border border-neutral-200/60 dark:border-neutral-700/30"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`w-full py-2.5 ${styles.confirmBtn} rounded-xl font-sans font-bold text-xs transition-all duration-300 cursor-pointer text-center`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
