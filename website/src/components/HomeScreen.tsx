import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'standard': return 'توصيل عادي';
      case 'express': return 'توصيل سريع';
      case 'urgent': return 'توصيل مستعجل';
      case 'vip': return 'توصيل VIP';
      default: return 'خدمة';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'standard': return '📦';
      case 'express': return '🚀';
      case 'urgent': return '⚡';
      case 'vip': return '👑';
      default: return '📦';
    }
  };

  return (
    <div className="p-4 pb-24 bg-gradient-to-b from-purple-50 to-white" dir="rtl">
      {/* Premium Header with Trust Badge */}
      <div className="mb-6 mt-2">
        <div className="bg-gradient-to-br from-purple-700 to-indigo-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-white text-2xl mb-2">مرحباً بك 👋</h1>
                <p className="text-purple-100 text-sm">نقدم خدمات التوصيل بكل ثقة وأمانة</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 border border-white/30">
                <div className="text-center">
                  <span className="text-3xl block">🛡️</span>
                  <p className="text-white text-xs mt-1">موثوق</p>
                </div>
              </div>
            </div>
            
            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 text-center border border-white/20">
                <span className="text-yellow-300 block mb-1">⭐</span>
                <p className="text-white text-xs">4.9 تقييم</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 text-center border border-white/20">
                <span className="text-green-300 block mb-1">✓</span>
                <p className="text-white text-xs">مؤمّن 100%</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 text-center border border-white/20">
                <span className="text-blue-300 block mb-1">🔒</span>
                <p className="text-white text-xs">آمن تماماً</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid with Professional Design */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-800 font-semibold">خدماتنا المميزة</h3>
          <span className="text-xs text-purple-600 bg-purple-50 px-3 py-1 rounded-full">معتمدة ✓</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onSelectService}
            className="group bg-white rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all active:scale-95 border-2 border-purple-100 hover:border-purple-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-purple-50 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform"></div>
            <div className="relative z-10">
              <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                <span className="text-2xl">📦</span>
              </div>
              <h4 className="text-gray-800 font-semibold text-sm mb-1">توصيل عادي</h4>
              <p className="text-xs text-gray-500 mb-2">24-48 ساعة</p>
              <div className="flex items-center gap-1">
                <span className="text-green-600 text-xs">✓</span>
                <span className="text-xs text-gray-600">موثوق</span>
              </div>
            </div>
          </button>
          
          <button
            onClick={onSelectService}
            className="group bg-white rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all active:scale-95 border-2 border-indigo-100 hover:border-indigo-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-50 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform"></div>
            <div className="relative z-10">
              <div className="bg-indigo-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                <span className="text-2xl">🚀</span>
              </div>
              <h4 className="text-gray-800 font-semibold text-sm mb-1">توصيل سريع</h4>
              <p className="text-xs text-gray-500 mb-2">12 ساعة</p>
              <div className="flex items-center gap-1">
                <span className="text-green-600 text-xs">✓</span>
                <span className="text-xs text-gray-600">سريع وآمن</span>
              </div>
            </div>
          </button>
          
          <button
            onClick={onSelectService}
            className="group bg-white rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all active:scale-95 border-2 border-amber-100 hover:border-amber-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-amber-50 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform"></div>
            <div className="relative z-10">
              <div className="bg-amber-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                <span className="text-2xl">⚡</span>
              </div>
              <h4 className="text-gray-800 font-semibold text-sm mb-1">توصيل مستعجل</h4>
              <p className="text-xs text-gray-500 mb-2">6 ساعات</p>
              <div className="flex items-center gap-1">
                <span className="text-green-600 text-xs">✓</span>
                <span className="text-xs text-gray-600">فوري</span>
              </div>
            </div>
          </button>
          
          <button
            onClick={onSelectService}
            className="group bg-white rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all active:scale-95 border-2 border-pink-100 hover:border-pink-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-pink-50 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform"></div>
            <div className="relative z-10">
              <div className="bg-pink-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">
                <span className="text-2xl">👑</span>
              </div>
              <h4 className="text-gray-800 font-semibold text-sm mb-1">توصيل VIP</h4>
              <p className="text-xs text-gray-500 mb-2">خدمة مميزة</p>
              <div className="flex items-center gap-1">
                <span className="text-green-600 text-xs">✓</span>
                <span className="text-xs text-gray-600">فاخر</span>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Active Orders with Premium Design */}
      {pendingOrders.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-800 font-semibold">الشحنات الحالية</h3>
            <span className="text-xs text-blue-600">متتبعة 📍</span>
          </div>
          <div className="space-y-3">
            {pendingOrders.map(order => (
              <div key={order.id} className="bg-white rounded-2xl p-4 shadow-lg border-2 border-gray-100 hover:border-purple-200 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">{getServiceIcon(order.serviceType)}</span>
                    </div>
                    <div>
                      <p className="text-gray-800 font-semibold text-sm mb-1">
                        {getServiceName(order.serviceType)}
                      </p>
                      <p className="text-xs text-gray-500">{order.date} - {order.time}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                    order.status === 'in-progress' 
                      ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                      : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                  }`}>
                    {order.status === 'in-progress' ? '🚛 جارية' : '⏳ قيد الانتظار'}
                  </span>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-3 mb-3">
                  <p className="text-sm text-gray-700 mb-1">
                    <span className="text-gray-500">من:</span> {order.fromCity} 
                    <span className="mx-2 text-gray-400">←</span>
                    <span className="text-gray-500">إلى:</span> {order.toCity}
                  </p>
                  {order.weight && (
                    <p className="text-xs text-gray-600 mt-2">
                      ⚖️ {order.weight} كجم • 📦 {order.packageType}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-purple-600 font-bold">{order.price} ريال</span>
                    <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">✓ مؤمّن</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Statistics with Trust Elements */}
      <div className="mb-6">
        <h3 className="text-gray-800 font-semibold mb-3">إحصائياتك</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 text-center shadow-md border-2 border-purple-100">
            <div className="bg-purple-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-xl">📦</span>
            </div>
            <p className="text-2xl text-purple-600 font-bold mb-1">{orders.length}</p>
            <p className="text-xs text-gray-600">إجمالي الشحنات</p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-md border-2 border-green-100">
            <div className="bg-green-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-xl">✓</span>
            </div>
            <p className="text-2xl text-green-600 font-bold mb-1">
              {orders.filter(o => o.status === 'completed').length}
            </p>
            <p className="text-xs text-gray-600">شحنات مكتملة</p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-md border-2 border-blue-100">
            <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-xl">💰</span>
            </div>
            <p className="text-lg text-blue-600 font-bold mb-1">
              {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
            </p>
            <p className="text-xs text-gray-600">ريال تم إنفاقه</p>
          </div>
        </div>
      </div>

      {/* Premium Trust Badge */}
      <div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-5 border-2 border-purple-100 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-gradient-to-br from-purple-600 to-indigo-600 w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
            <span className="text-3xl">🛡️</span>
          </div>
          <div className="flex-1">
            <h4 className="text-gray-800 font-bold mb-2">ضمان الثقة والأمانة</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              جميع شحناتك محمية بالتأمين الشامل ومتتبعة على مدار الساعة مع فريق دعم متاح دائماً
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full border border-purple-200">
                ✓ معتمد
              </span>
              <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full border border-green-200">
                🔒 آمن 100%
              </span>
              <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full border border-blue-200">
                ⭐ تقييم 4.9
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
