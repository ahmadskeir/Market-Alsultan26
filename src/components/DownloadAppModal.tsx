import React, { useState, useEffect } from 'react';
import { Smartphone, X, Download, Sparkles, CheckCircle2, Apple, Play, Bell, Share, PlusSquare } from 'lucide-react';
import { Language } from '../types';

interface DownloadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  appDownloadUrl?: string;
}

export const DownloadAppModal: React.FC<DownloadAppModalProps> = ({
  isOpen,
  onClose,
  lang,
  appDownloadUrl,
}) => {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const checkPrompt = () => {
      if ((window as any).deferredPWAInstallPrompt) {
        setDeferredPrompt((window as any).deferredPWAInstallPrompt);
      }
    };

    checkPrompt();

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      (window as any).deferredPWAInstallPrompt = e;
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('pwaInstallPromptReady', checkPrompt);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('pwaInstallPromptReady', checkPrompt);
    };
  }, []);

  if (!isOpen) return null;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrPhone.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmailOrPhone('');
      onClose();
    }, 2500);
  };

  const handleNativePWAInstall = async () => {
    const promptToUse = deferredPrompt || (window as any).deferredPWAInstallPrompt;
    if (promptToUse) {
      promptToUse.prompt();
      const { outcome } = await promptToUse.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
      (window as any).deferredPWAInstallPrompt = null;
    } else if (appDownloadUrl && appDownloadUrl.startsWith('http')) {
      window.open(appDownloadUrl, '_blank');
    } else {
      alert(
        lang === 'ar'
          ? 'لتثبيت التطبيق فوراً على جوالك:\n\n1. على أندرويد (Chrome): اضغط على خيارات المتصفح (⋮) ثم اختر "التثبيت على الجوال" أو "إضافة للشاشة الرئيسية".\n2. على آيفون (Safari): اضغط على زر المشاركة (Share) ثم اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).'
          : 'To install on phone:\n1. Android: Tap browser menu (⋮) -> Install App.\n2. iPhone: Tap Share -> Add to Home Screen.'
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn font-['Cairo']">
      <div
        className="relative w-full max-w-md bg-[#12141F] border border-red-500/30 rounded-3xl p-6 shadow-2xl shadow-red-950/80 text-white overflow-hidden space-y-4 animate-scaleUp max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Background Glows */}
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-red-600/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-full bg-[#1C1F2E] hover:bg-[#282C40] text-gray-400 hover:text-white transition-all cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon & Title */}
        <div className="text-center space-y-2 pt-2">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-black p-2 border border-red-500/40 shadow-xl shadow-red-600/30 flex items-center justify-center">
            <img src="/cart-icon.svg" alt="MARKET ALSULTAN" className="w-full h-full object-contain" />
          </div>

          <div>
            <span className="px-3 py-0.5 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 text-[11px] font-black uppercase tracking-wider">
              {lang === 'ar' ? 'تطبيق الهاتف الذكي 📱' : 'Smart Mobile App 📱'}
            </span>
            <h2 className="text-xl sm:text-2xl font-black italic tracking-wider text-white mt-1.5 uppercase font-serif">
              MARKET ALSULTAN
            </h2>
            <p className="text-xs text-gray-300 mt-1">
              {lang === 'ar'
                ? 'تثبيت تطبيق ماركت السلطان على الشاشة الرئيسية للجوال بضغطة زر واحدة'
                : 'Install MARKET ALSULTAN app on your phone home screen with one tap'}
            </p>
          </div>
        </div>

        {/* Primary Action Button */}
        {isInstalled ? (
          <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold text-center flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{lang === 'ar' ? 'التطبيق مثبت بالفعل على شاشة جوالك الرئيسية! 🎉' : 'App is already installed on your home screen! 🎉'}</span>
          </div>
        ) : (
          <button
            onClick={handleNativePWAInstall}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-red-600/40 active:scale-98 transition-all cursor-pointer"
          >
            <Download className="w-5 h-5" />
            <span>{deferredPrompt ? (lang === 'ar' ? 'تثبيت التطبيق بنقرة واحدة ⚡' : 'One-Click Install App ⚡') : (lang === 'ar' ? 'تثبيت التطبيق على الجوال 📱' : 'Install App on Phone 📱')}</span>
          </button>
        )}

        {/* Quick Instructions for iOS and Android */}
        <div className="p-3.5 rounded-2xl bg-[#1A1D2D] border border-[#2A2E45] space-y-2.5 text-xs text-gray-300">
          <div className="flex items-center gap-1.5 text-amber-400 font-bold">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{lang === 'ar' ? 'خطوات التثبيت السريعة:' : 'Quick Installation Steps:'}</span>
          </div>

          <div className="space-y-2 text-[11px] leading-relaxed">
            <div className="p-2 rounded-xl bg-black/40 border border-white/5 flex items-start gap-2">
              <Apple className="w-4 h-4 text-gray-200 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">{lang === 'ar' ? 'على أجهزة آيفون (iOS / Safari):' : 'On iPhone (iOS / Safari):'}</strong>
                <span>{lang === 'ar' ? 'اضغط زر المشاركة ' : 'Tap Share '}</span>
                <Share className="w-3 h-3 text-blue-400 inline mx-0.5" />
                <span>{lang === 'ar' ? ' في الموبايل، ثم اختر "إضافة إلى الشاشة الرئيسية" ' : ' then select "Add to Home Screen" '}</span>
                <PlusSquare className="w-3 h-3 text-emerald-400 inline mx-0.5" />
              </div>
            </div>

            <div className="p-2 rounded-xl bg-black/40 border border-white/5 flex items-start gap-2">
              <Play className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">{lang === 'ar' ? 'على أجهزة أندرويد (Android / Chrome):' : 'On Android (Chrome):'}</strong>
                <span>{lang === 'ar' ? 'اضغط خيارات المتصفح (⋮) ثم اختر "التثبيت على الجوال" أو اضغط زر التثبيت أعلاه.' : 'Tap browser menu (⋮) -> Install App.'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Subscribe Notification Form */}
        <div className="pt-2 border-t border-[#232738] space-y-2">
          {subscribed ? (
            <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'ar' ? 'تم تسجيل رقمك! سنرسل لك إشعاراً بعروض الماركت 🎉' : 'Subscribed to market deals! 🎉'}</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <label className="block text-[11px] text-gray-400 font-bold">
                {lang === 'ar' ? 'أدخل رقمك ليصلك إشعار فور توفر أحدث العروض:' : 'Enter phone for market deals notifications:'}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={lang === 'ar' ? 'رقم الهاتف...' : 'Phone number...'}
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  className="flex-1 bg-[#1A1D2D] border border-[#2E334D] focus:border-red-500 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 outline-none transition-all"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#252A3F] hover:bg-red-600 text-white font-bold text-xs rounded-xl border border-white/10 transition-all cursor-pointer shrink-0 flex items-center gap-1"
                >
                  <Bell className="w-3.5 h-3.5 text-amber-400" />
                  <span>{lang === 'ar' ? 'اشتراك' : 'Subscribe'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
