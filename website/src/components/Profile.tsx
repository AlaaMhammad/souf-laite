import { User } from '../App';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onSettings, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="p-4 pb-24 bg-gradient-to-b from-purple-50 to-white min-h-screen" dir="rtl">
      {/* Premium Profile Header */}
      <div className="relative bg-gradient-to-br from-purple-700 to-indigo-800 rounded-3xl p-6 mb-6 shadow-2xl overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16"></div>
        
        {/* Profile content */}
        <div className="relative z-10">
          <div className="flex flex-col items-center text-center">
            {/* Profile Picture with Premium Border */}
            <div className="relative mb-4">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full animate-pulse blur-sm"></div>
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="relative w-24 h-24 rounded-full border-4 border-white shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full p-2 shadow-lg border-2 border-white">
                <span className="text-lg">⭐</span>
              </div>
            </div>
            
            {/* User Info */}
            <h2 className="text-white text-xl font-bold mb-1">{user.name}</h2>
            <p className="text-purple-100 text-sm mb-4">{user.email}</p>
            
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-purple-900 px-5 py-2.5 rounded-full shadow-lg font-bold">
              <span className="text-lg">👑</span>
              <span className="text-sm">عميل موثوق</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-2xl p-4 text-center shadow-lg border-2 border-green-100">
          <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
            <span className="text-2xl">✓</span>
          </div>
          <p className="text-xs text-gray-600 font-medium">حساب موثق</p>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-lg border-2 border-blue-100">
          <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
            <span className="text-2xl">🛡️</span>
          </div>
          <p className="text-xs text-gray-600 font-medium">محمي 100%</p>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-lg border-2 border-purple-100">
          <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
            <span className="text-2xl">⭐</span>
          </div>
          <p className="text-xs text-gray-600 font-medium">تقييم 4.9</p>
        </div>
      </div>

      {/* Menu Items with Premium Design */}
      <div className="space-y-3 mb-6">
        <button 
          className="w-full bg-white rounded-2xl p-5 flex items-center justify-between shadow-lg border-2 border-gray-100 hover:border-purple-300 hover:shadow-xl transition-all group"
          onClick={onAccountInfo}
        >
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-purple-100 to-indigo-100 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-2xl">👤</span>
            </div>
            <div className="text-right">
              <p className="text-gray-800 font-bold text-sm">معلومات الحساب</p>
              <p className="text-xs text-gray-500">إدارة بياناتك الشخصية</p>
            </div>
          </div>
          <span className="text-gray-400 group-hover:text-purple-600 transition-colors">←</span>
        </button>

        <button 
          className="w-full bg-white rounded-2xl p-5 flex items-center justify-between shadow-lg border-2 border-gray-100 hover:border-purple-300 hover:shadow-xl transition-all group"
          onClick={onHelp}
        >
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-2xl">💬</span>
            </div>
            <div className="text-right">
              <p className="text-gray-800 font-bold text-sm">المساعدة والدعم</p>
              <p className="text-xs text-gray-500">نحن هنا لمساعدتك</p>
            </div>
          </div>
          <span className="text-gray-400 group-hover:text-purple-600 transition-colors">←</span>
        </button>

        <button 
          className="w-full bg-white rounded-2xl p-5 flex items-center justify-between shadow-lg border-2 border-gray-100 hover:border-purple-300 hover:shadow-xl transition-all group"
          onClick={onSettings}
        >
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-gray-100 to-slate-100 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-2xl">⚙️</span>
            </div>
            <div className="text-right">
              <p className="text-gray-800 font-bold text-sm">الإعدادات</p>
              <p className="text-xs text-gray-500">تخصيص التطبيق</p>
            </div>
          </div>
          <span className="text-gray-400 group-hover:text-purple-600 transition-colors">←</span>
        </button>
      </div>

      {/* Security & Privacy Section */}
      <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl p-5 mb-6 border-2 border-purple-200 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-br from-purple-600 to-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center">
            <span className="text-xl">🔒</span>
          </div>
          <h3 className="text-gray-800 font-bold">الأمان والخصوصية</h3>
        </div>
        
        <div className="space-y-2">
          <button 
            onClick={onPrivacy}
            className="w-full bg-white/80 hover:bg-white rounded-xl p-3 flex items-center justify-between transition-all text-right"
          >
            <span className="text-sm text-gray-700 font-medium">سياسة الخصوصية</span>
            <span className="text-xs text-purple-600">عرض ←</span>
          </button>
          <button 
            onClick={onTerms}
            className="w-full bg-white/80 hover:bg-white rounded-xl p-3 flex items-center justify-between transition-all text-right"
          >
            <span className="text-sm text-gray-700 font-medium">الشروط والأحكام</span>
            <span className="text-xs text-purple-600">عرض ←</span>
          </button>
        </div>
      </div>

      {/* App Info */}
      <div className="bg-white rounded-2xl p-5 mb-6 shadow-lg border-2 border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">ℹ️</span>
          <h3 className="text-gray-800 font-bold">معلومات التطبيق</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">الإصدار</span>
            <span className="text-sm text-gray-800 font-semibold">1.0.0</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-600">اللغة</span>
            <span className="text-sm text-gray-800 font-semibold">العربية 🇸🇦</span>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="w-full bg-gradient-to-r from-red-50 to-rose-50 hover:from-red-100 hover:to-rose-100 text-red-600 rounded-2xl py-4 flex items-center justify-center gap-3 transition-all border-2 border-red-200 shadow-md hover:shadow-lg font-bold"
      >
        <span className="text-xl">🚪</span>
        <span>تسجيل الخروج</span>
      </button>

      {/* Delete Account Button */}
      <button
        onClick={onDeleteAccount}
        className="w-full bg-gray-50 hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-2xl py-4 flex items-center justify-center gap-3 transition-all border-2 border-gray-200 hover:border-red-200 mt-3 shadow-md"
      >
        <span className="text-xl">🗑️</span>
        <span className="font-medium">حذف الحساب</span>
      </button>

      {/* Trust Footer */}
      <div className="mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-4 text-center shadow-xl">
        <p className="text-white text-sm font-bold mb-2">✓ نضمن لك الثقة والأمانة</p>
        <p className="text-purple-100 text-xs">شحناتك في أيدٍ أمينة</p>
      </div>
    </div>
  );
}
