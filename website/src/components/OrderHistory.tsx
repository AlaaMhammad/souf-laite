import { useState } from 'react';
import { Order } from '../App';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return '✓ مكتمل';
      case 'in-progress':
        return '🚛 جارية';
      case 'pending':
        return '⏳ قيد الانتظار';
      case 'cancelled':
        return '✕ ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'standard':
        return 'توصيل عادي';
      case 'express':
        return 'توصيل سريع';
      case 'urgent':
        return 'توصيل مستعجل';
      case 'vip':
        return 'توصيل VIP';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'standard':
        return '📦';
      case 'express':
        return '🚀';
      case 'urgent':
        return '⚡';
      case 'vip':
        return '👑';
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Filter orders based on active filter
  const filteredOrders = sortedOrders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="p-4 pb-24 bg-gradient-to-b from-purple-50 to-white min-h-screen" dir="rtl">
      {/* Premium Header */}
      <div className="mb-6 mt-2">
        <div className="bg-gradient-to-br from-purple-700 to-indigo-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-white text-2xl mb-2">شحناتي 📦</h2>
                <p className="text-purple-100 text-sm">تتبع جميع شحناتك بكل شفافية</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-3 border border-white/30">
                <p className="text-white text-2xl font-bold">{orders.length}</p>
                <p className="text-purple-100 text-xs">شحنة</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-5 py-3 rounded-xl transition-all font-medium whitespace-nowrap ${
            activeFilter === 'all' 
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg scale-105' 
              : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-300 shadow-sm'
          }`}
        >
          <span className="flex items-center gap-2">
            📊 الكل ({orders.length})
          </span>
        </button>
        <button 
          onClick={() => setActiveFilter('in-progress')}
          className={`px-5 py-3 rounded-xl transition-all font-medium whitespace-nowrap ${
            activeFilter === 'in-progress' 
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg scale-105' 
              : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-300 shadow-sm'
          }`}
        >
          <span className="flex items-center gap-2">
            🚛 جارية ({orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length})
          </span>
        </button>
        <button 
          onClick={() => setActiveFilter('completed')}
          className={`px-5 py-3 rounded-xl transition-all font-medium whitespace-nowrap ${
            activeFilter === 'completed' 
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg scale-105' 
              : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-300 shadow-sm'
          }`}
        >
          <span className="flex items-center gap-2">
            ✓ مكتملة ({orders.filter(o => o.status === 'completed').length})
          </span>
        </button>
      </div>

      {/* Orders List with Premium Design */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl shadow-lg border-2 border-gray-100">
          <div className="bg-purple-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-5xl">📦</span>
          </div>
          <p className="text-gray-800 font-semibold mb-2">لا توجد شحنات</p>
          <p className="text-sm text-gray-500">ابدأ بطلب خدمة توصيل جديدة</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => (
            <div key={order.id} className="bg-white rounded-2xl p-5 shadow-lg border-2 border-gray-100 hover:border-purple-200 hover:shadow-xl transition-all">
              {/* Order Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-purple-100 to-indigo-100 w-14 h-14 rounded-2xl flex items-center justify-center shadow-md">
                    <span className="text-3xl">{getServiceIcon(order.serviceType)}</span>
                  </div>
                  <div>
                    <p className="text-gray-800 font-bold mb-1">{getServiceName(order.serviceType)}</p>
                    <p className="text-xs text-gray-500">📅 {order.date} • ⏰ {order.time}</p>
                  </div>
                </div>
                <span className={`text-xs px-3 py-2 rounded-xl font-semibold border-2 ${getStatusColor(order.status)}`}>
                  {getStatusText(order.status)}
                </span>
              </div>
              
              {/* Order Details */}
              <div className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-xl p-4 mb-4 border border-purple-100">
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">من</p>
                    <p className="text-sm text-gray-800 font-semibold">📍 {order.fromCity}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">إلى</p>
                    <p className="text-sm text-gray-800 font-semibold">📍 {order.toCity}</p>
                  </div>
                </div>
                
                <div className="pt-3 border-t border-purple-200">
                  <p className="text-xs text-gray-600 mb-2">
                    📦 <span className="font-medium">{order.packageType}</span> • ⚖️ {order.weight} كجم
                  </p>
                  {order.recipientName && (
                    <p className="text-xs text-gray-600">
                      👤 المستلم: <span className="font-medium">{order.recipientName}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Order Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="bg-purple-100 px-4 py-2 rounded-xl border border-purple-200">
                    <p className="text-purple-700 font-bold text-lg">{order.price} ريال</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-lg border border-green-200 font-medium">
                    ✓ مؤمّن
                  </span>
                </div>
                
                {order.status === 'completed' && (
                  <button 
                    onClick={() => onReorder(order)}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-md hover:shadow-lg transition-all"
                  >
                    🔄 إعادة الطلب
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Premium Summary Card */}
      {orders.length > 0 && (
        <div className="mt-6 bg-gradient-to-br from-purple-700 to-indigo-800 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">📊</span>
              <h3 className="text-white font-bold">ملخص الشحنات</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <p className="text-purple-100 text-xs mb-1">إجمالي الشحنات</p>
                <p className="text-white text-2xl font-bold">{orders.length}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <p className="text-purple-100 text-xs mb-1">الشحنات المكتملة</p>
                <p className="text-white text-2xl font-bold">
                  {orders.filter(o => o.status === 'completed').length}
                </p>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="flex items-center justify-between">
                <span className="text-purple-100 text-sm">إجمالي الإنفاق</span>
                <span className="text-white text-xl font-bold">
                  {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)} ريال
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Trust Badge */}
      <div className="mt-6 bg-white rounded-2xl p-4 shadow-lg border-2 border-purple-100">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-purple-600 to-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center shadow-md">
            <span className="text-2xl">🛡️</span>
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-700 font-semibold mb-1">جميع شحناتك محمية</p>
            <p className="text-xs text-gray-500">تأمين شامل • تتبع على مدار الساعة • دعم فوري</p>
          </div>
        </div>
      </div>
    </div>
  );
}
