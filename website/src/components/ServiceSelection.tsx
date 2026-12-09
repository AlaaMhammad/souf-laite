import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'standard' as ServiceType,
      name: 'توصيل عادي',
      description: 'توصيل خلال 24-48 ساعة',
      icon: '📦',
      price: 'من 50 ريال',
      color: 'from-purple-500 to-purple-600',
      borderColor: 'border-purple-200',
      bgColor: 'bg-purple-50',
      features: ['✓ توصيل آمن ومضمون', '✓ تتبع لحظي للشحنة', '✓ تأمين شامل', '✓ خدمة عملاء 24/7']
    },
    {
      id: 'express' as ServiceType,
      name: 'توصيل سريع',
      icon: '🚀',
      description: 'توصيل خلال 12 ساعة',
      price: 'من 100 ريال',
      color: 'from-indigo-500 to-blue-500',
      borderColor: 'border-indigo-200',
      bgColor: 'bg-indigo-50',
      features: ['✓ توصيل سريع', '✓ أولوية في التوصيل', '✓ تتبع مباشر', '✓ ضمان الوقت']
    },
    {
      id: 'urgent' as ServiceType,
      name: 'توصيل مستعجل',
      icon: '⚡',
      description: 'توصيل خلال 6 ساعات',
      price: 'من 80 ريال',
      color: 'from-amber-400 to-yellow-500',
      borderColor: 'border-amber-200',
      bgColor: 'bg-amber-50',
      features: ['✓ توصيل فوري', '✓ أولوية قصوى', '✓ تتبع لحظي', '✓ توصيل مضمون']
    },
    {
      id: 'vip' as ServiceType,
      name: 'توصيل VIP',
      icon: '👑',
      description: 'خدمة توصيل مميزة للطرود القيمة',
      price: 'من 150 ريال',
      color: 'from-pink-500 to-rose-500',
      borderColor: 'border-pink-200',
      bgColor: 'bg-pink-50',
      features: ['✓ عناية خاصة فائقة', '✓ تغليف احترافي', '✓ تأمين إضافي', '✓ مندوب مخصص']
    }
  ];

  return (
    <div className="p-4 pb-24 bg-gradient-to-b from-purple-50 to-white min-h-screen" dir="rtl">
      {/* Premium Header */}
      <div className="mb-6 mt-2">
        <div className="bg-gradient-to-br from-purple-700 to-indigo-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
          
          <div className="relative z-10">
            <h2 className="text-white text-2xl mb-2">اختر نوع الخدمة 📦</h2>
            <p className="text-purple-100 text-sm">خدمات موثوقة تناسب جميع احتياجاتك</p>
          </div>
        </div>
      </div>

      {/* Services with Premium Cards */}
      <div className="space-y-4">
        {services.map(service => (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className={`group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer active:scale-98 border-2 ${service.borderColor} relative`}
          >
            {/* Trust Badge */}
            <div className="absolute top-4 left-4 z-20">
              <div className="bg-green-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg flex items-center gap-1">
                <span>✓</span>
                <span>موثوق</span>
              </div>
            </div>

            {/* Service Header with Gradient */}
            <div className={`bg-gradient-to-r ${service.color} p-6 text-white relative overflow-hidden`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center border-2 border-white/30 shadow-lg">
                      <span className="text-4xl">{service.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg mb-1">{service.name}</h3>
                      <p className="text-sm text-white/90">{service.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/30">
                    <p className="text-white font-bold">{service.price}</p>
                  </div>
                  <button className="bg-white/30 hover:bg-white/40 backdrop-blur-sm px-5 py-2.5 rounded-xl text-sm transition-colors text-white font-bold border border-white/30 shadow-lg">
                    احجز الآن ←
                  </button>
                </div>
              </div>
            </div>
            
            {/* Service Features */}
            <div className={`${service.bgColor} p-5`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-bold text-gray-700">المميزات الرئيسية:</span>
                <div className="h-px flex-1 bg-gray-300"></div>
              </div>
              <div className="space-y-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                    <span className="text-sm text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Indicators Footer */}
            <div className="bg-white p-4 border-t-2 border-gray-100">
              <div className="flex items-center justify-center gap-4 text-xs">
                <span className="flex items-center gap-1 text-green-600 font-medium">
                  <span>🛡️</span>
                  <span>مؤمّن بالكامل</span>
                </span>
                <span className="text-gray-300">•</span>
                <span className="flex items-center gap-1 text-blue-600 font-medium">
                  <span>📍</span>
                  <span>تتبع لحظي</span>
                </span>
                <span className="text-gray-300">•</span>
                <span className="flex items-center gap-1 text-purple-600 font-medium">
                  <span>⭐</span>
                  <span>تقييم 4.9</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Premium Trust Section */}
      <div className="mt-6 bg-gradient-to-br from-white to-purple-50 rounded-2xl p-6 border-2 border-purple-100 shadow-xl">
        <div className="flex items-start gap-4">
          <div className="bg-gradient-to-br from-purple-600 to-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
            <span className="text-3xl">🛡️</span>
          </div>
          <div className="flex-1">
            <h4 className="text-gray-800 font-bold mb-2 text-lg">ضمان الثقة والأمانة</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              جميع خدماتنا محمية بتأمين شامل ومتتبعة على مدار الساعة. نضمن لك وصول شحنتك بأمان تام مع فريق دعم متاح دائماً لخدمتك
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-full border border-green-200 font-bold">
                ✓ معتمد ومرخص
              </span>
              <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full border border-blue-200 font-bold">
                🔒 آمن 100%
              </span>
              <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full border border-purple-200 font-bold">
                ⭐ أكثر من 10,000 عميل
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
