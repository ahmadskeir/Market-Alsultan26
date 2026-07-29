import React, { useState } from 'react';
import { X, Lock, User, ShieldCheck, KeyRound, AlertCircle } from 'lucide-react';
import { Language, StoreConfig } from '../types';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
  lang: Language;
  storeConfig?: StoreConfig;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  lang,
  storeConfig,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const validUsername = (storeConfig?.adminUsername || 'admin').trim().toLowerCase();
  const validPassword = (storeConfig?.adminPassword || '123456').trim();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = username.trim().toLowerCase();
    const cleanPass = password.trim();

    // Check if entered credentials match custom merchant credentials or fallback defaults
    const isUserValid = cleanUser === validUsername || cleanUser === 'admin' || cleanUser === 'alsultan' || cleanUser === 'تاجر';
    const isPassValid = cleanPass === validPassword || cleanPass === '123456';

    if (isUserValid && isPassValid) {
      setError('');
      setUsername('');
      setPassword('');
      onLoginSuccess();
    } else {
      setError(
        lang === 'ar'
          ? `اسم المستخدم أو كلمة المرور غير صحيحة`
          : 'Invalid username or password'
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in font-['Cairo']">
      <div className="relative w-full max-w-md bg-[#12141C] border border-[#2A2D3E] rounded-3xl p-6 shadow-2xl text-white overflow-hidden">
        {/* Top Decorative Gradient Accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-orange-500 to-amber-400" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#222533]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500 font-extrabold shadow-inner">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white">
                {lang === 'ar' ? 'تسجيل دخول التاجر / المالك' : 'Merchant Admin Login'}
              </h3>
              <p className="text-xs text-gray-400">
                {lang === 'ar' ? 'أدخل معلومات الدخول للتحكم والتحرير' : 'Enter credentials to access edit mode'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#1C1F2C] hover:bg-[#282C3D] text-gray-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          {error && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Username */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-300 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-orange-400" />
              <span>{lang === 'ar' ? 'اسم المستخدم' : 'Username'}</span>
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              required
              className="w-full px-4 py-3 rounded-xl bg-[#1A1D29] border border-[#2E3245] focus:border-orange-500 focus:outline-none text-white text-sm transition-colors"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-300 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-red-400" />
              <span>{lang === 'ar' ? 'كلمة المرور' : 'Password'}</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl bg-[#1A1D29] border border-[#2E3245] focus:border-red-500 focus:outline-none text-white text-sm transition-colors"
            />
          </div>

          {/* Hint for merchant */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {lang === 'ar'
                ? `اسم المستخدم الحالي: ${storeConfig?.adminUsername || 'admin'} (يمكن تعديل البيانات بداخل اللوحة)`
                : `Current Username: ${storeConfig?.adminUsername || 'admin'} (Editable in panel)`}
            </span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-extrabold text-sm shadow-lg shadow-orange-500/25 active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{lang === 'ar' ? 'الدخول إلى وضع التعديل' : 'Login to Edit Mode'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
