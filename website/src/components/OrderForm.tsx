import { useState } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [selectedWeight, setSelectedWeight] = useState<number>(5);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    fromCity: '',
    toCity: '',
    address: '',
    details: '',
    weight: 5,
    packageType: '',
    recipientName: '',
    recipientPhone: '',
    price: serviceType === 'standard' ? 50 : serviceType === 'express' ? 100 : serviceType === 'urgent' ? 80 : 150
  });

  const serviceName = 
    serviceType === 'standard' ? 'توصيل عادي' : 
    serviceType === 'express' ? 'توصيل سريع' : 
    serviceType === 'urgent' ? 'توصيل مستعجل' :
    'توصيل VIP';

  const serviceIcon = 
    serviceType === 'standard' ? '📦' : 
    serviceType === 'express' ? '🚀' : 
    serviceType === 'urgent' ? '⚡' :
    '👑';

  const serviceColor = 
    serviceType === 'standard' ? 'from-purple-600 to-purple-700' : 
    serviceType === 'express' ? 'from-indigo-600 to-blue-600' : 
    serviceType === 'urgent' ? 'from-amber-500 to-yellow-500' :
    'from-pink-600 to-rose-600';

  const handleWeightChange = (weight: number) => {
    setSelectedWeight(weight);
    setFormData({ ...formData, weight: weight });
    
    // حساب السعر حسب الوزن
    let basePrice = serviceType === 'standard' ? 50 : serviceType === 'express' ? 100 : serviceType === 'urgent' ? 80 : 150;
    
    // زيادة السعر حسب الوزن
    if (weight > 5) {
      basePrice += (weight - 5) * 5; // زيادة 5 ريال لكل كجم إضافي
    }
    
    setFormData({ ...formData, weight: weight, price: Math.round(basePrice) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      serviceType,
      ...formData
    });
  };

  const cities = [
    'الرياض',
    'جدة',
    'الدمام',
    'مكة المكرمة',
    'المدينة المنورة',
    'الطائف',
    'تبوك',
    'الخبر',
    'أبها',
    'القطيف',
    'الأحساء',
    'الجبيل',
    'ينبع',
    'الخرج',
    'بريدة'
  ];

  const packageTypes = [
    'ملابس',
    'وثائق',
    'أدوات إلكترونية',
    'أغذية',
    'كتب',
    'هدايا',
    'أدوية',
    'مجوهرات',
    'أخرى'
  ];

  return (
    <div className="p-4 pb-24 bg-gradient-to-b from-purple-50 to-white min-h-screen" dir="rtl">
      {/* Premium Header */}
      <div className="mb-6 mt-2">
        <div className={`bg-gradient-to-r ${serviceColor} rounded-3xl p-6 shadow-2xl relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-3">
              <div className="bg-white/20 backdrop-blur-sm w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-white/30">
                <span className="text-3xl">{serviceIcon}</span>
              </div>
              <div>
                <h2 className="text-white text-xl font-bold">{serviceName}</h2>
                <p className="text-white/90 text-sm">املأ البيانات بدقة لضمان التوصيل الآمن</p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full border border-white/30 font-medium">
                ✓ مؤمّن
              </span>
              <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full border border-white/30 font-medium">
                🛡️ موثوق
              </span>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Date & Time Section */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border-2 border-purple-100">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">📅</span>
            <h3 className="text-gray-800 font-bold">موعد الاستلام</h3>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-700 font-medium mb-2">التاريخ</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full bg-purple-50 rounded-xl px-4 py-3.5 border-2 border-purple-200 focus:border-purple-500 focus:outline-none font-medium transition-all"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 font-medium mb-2">الوقت</label>
              <select
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full bg-purple-50 rounded-xl px-4 py-3.5 border-2 border-purple-200 focus:border-purple-500 focus:outline-none font-medium transition-all"
              >
                <option value="">اختر الوقت</option>
                <option value="08:00">8:00 صباحاً</option>
                <option value="10:00">10:00 صباحاً</option>
                <option value="12:00">12:00 ظهراً</option>
                <option value="14:00">2:00 مساءً</option>
                <option value="16:00">4:00 مساءً</option>
                <option value="18:00">6:00 مساءً</option>
                <option value="20:00">8:00 مساءً</option>
              </select>
            </div>
          </div>
        </div>

        {/* Locations Section */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border-2 border-purple-100">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">📍</span>
            <h3 className="text-gray-800 font-bold">المواقع</h3>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-700 font-medium mb-2">من المدينة</label>
              <select
                required
                value={formData.fromCity}
                onChange={(e) => setFormData({ ...formData, fromCity: e.target.value })}
                className="w-full bg-purple-50 rounded-xl px-4 py-3.5 border-2 border-purple-200 focus:border-purple-500 focus:outline-none font-medium transition-all"
              >
                <option value="">اختر المدينة</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 font-medium mb-2">إلى المدينة</label>
              <select
                required
                value={formData.toCity}
                onChange={(e) => setFormData({ ...formData, toCity: e.target.value })}
                className="w-full bg-purple-50 rounded-xl px-4 py-3.5 border-2 border-purple-200 focus:border-purple-500 focus:outline-none font-medium transition-all"
              >
                <option value="">اختر المدينة</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 font-medium mb-2">عنوان الاستلام التفصيلي</label>
              <input
                type="text"
                required
                placeholder="أدخل العنوان بالتفصيل (الحي، الشارع، رقم المبنى)"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-purple-50 rounded-xl px-4 py-3.5 border-2 border-purple-200 focus:border-purple-500 focus:outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Package Details Section */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border-2 border-purple-100">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">📦</span>
            <h3 className="text-gray-800 font-bold">تفاصيل الطرد</h3>
          </div>
          
          <div className="space-y-4">
            {/* Weight Selection */}
            <div>
              <label className="block text-sm text-gray-700 font-medium mb-3">الوزن التقريبي (كجم)</label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 5, 10, 15, 20, 25, 30].map((weight) => (
                  <button
                    key={weight}
                    type="button"
                    onClick={() => handleWeightChange(weight)}
                    className={`p-3 rounded-xl border-2 transition-all font-bold ${
                      selectedWeight === weight
                        ? 'border-purple-500 bg-purple-100 text-purple-700 scale-105 shadow-md'
                        : 'border-purple-200 bg-purple-50 hover:border-purple-400 hover:scale-105'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold text-lg">{weight}</div>
                      <div className="text-xs text-gray-600">كجم</div>
                    </div>
                  </button>
                ))}
              </div>
              {selectedWeight > 5 && (
                <p className="text-xs text-purple-600 mt-2 text-center font-medium bg-purple-50 py-2 rounded-lg">
                  💰 زيادة 5 ريال لكل كجم إضافي
                </p>
              )}
            </div>

            {/* Package Type */}
            <div>
              <label className="block text-sm text-gray-700 font-medium mb-2">نوع الطرد</label>
              <select
                required
                value={formData.packageType}
                onChange={(e) => setFormData({ ...formData, packageType: e.target.value })}
                className="w-full bg-purple-50 rounded-xl px-4 py-3.5 border-2 border-purple-200 focus:border-purple-500 focus:outline-none font-medium transition-all"
              >
                <option value="">اختر نوع الطرد</option>
                {packageTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Recipient Info Section */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border-2 border-purple-100">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">👤</span>
            <h3 className="text-gray-800 font-bold">معلومات المستلم</h3>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-700 font-medium mb-2">
                اسم المستلم <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="الاسم الكامل"
                value={formData.recipientName}
                onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                className="w-full bg-purple-50 rounded-xl px-4 py-3.5 border-2 border-purple-200 focus:border-purple-500 focus:outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 font-medium mb-2">
                رقم هاتف المستلم <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="05xxxxxxxx"
                value={formData.recipientPhone}
                onChange={(e) => setFormData({ ...formData, recipientPhone: e.target.value })}
                className="w-full bg-purple-50 rounded-xl px-4 py-3.5 border-2 border-purple-200 focus:border-purple-500 focus:outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 font-medium mb-2">تفاصيل إضافية (اختياري)</label>
              <textarea
                rows={3}
                placeholder="أي معلومات إضافية عن الطرد..."
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full bg-purple-50 rounded-xl px-4 py-3.5 border-2 border-purple-200 focus:border-purple-500 focus:outline-none resize-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Price Summary with Premium Design */}
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-5 text-white shadow-2xl border-2 border-purple-400">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">💰</span>
            <h3 className="text-white font-bold text-lg">ملخص التكلفة</h3>
          </div>
          
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <span className="text-purple-100">السعر الأساسي</span>
              <span className="text-white font-bold">{formData.price} ريال</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <span className="text-purple-100">ضريبة القيمة المضافة (15%)</span>
              <span className="text-white font-bold">{(formData.price * 0.15).toFixed(2)} ريال</span>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-white font-bold text-lg">المجموع النهائي</span>
              <span className="text-yellow-300 font-bold text-2xl">{(formData.price * 1.15).toFixed(2)} ريال</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
            <p className="text-xs text-white text-center">
              ✓ شامل التأمين الكامل • 📍 التتبع المباشر • 🛡️ الحماية الشاملة
            </p>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border-2 border-purple-100">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">💵</span>
            <h3 className="text-gray-800 font-bold">طريقة الدفع</h3>
          </div>
          <label className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl cursor-pointer border-2 border-green-200">
            <input type="radio" name="payment" defaultChecked className="text-purple-600 w-5 h-5" />
            <span className="text-sm font-bold text-gray-800">💵 نقداً عند الاستلام</span>
            <span className="mr-auto bg-green-500 text-white text-xs px-3 py-1 rounded-full font-bold">✓ آمن</span>
          </label>
        </div>

        {/* Trust Notice */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 border-2 border-blue-200 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="bg-blue-500 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-xl">🛡️</span>
            </div>
            <div>
              <p className="text-sm text-gray-800 font-bold mb-2">ضمان الأمان والثقة</p>
              <p className="text-xs text-gray-600 leading-relaxed">
                سيتم إرسال رقم التتبع عبر الرسائل النصية فور استلام الطرد. جميع شحناتنا مؤمنة بالكامل ومحمية بأعلى معايير الأمان
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-2xl py-4 transition-all font-bold shadow-md border-2 border-gray-200"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-2xl py-4 shadow-xl hover:shadow-2xl transition-all font-bold"
          >
            ✓ تأكيد الطلب
          </button>
        </div>
      </form>
    </div>
  );
}
