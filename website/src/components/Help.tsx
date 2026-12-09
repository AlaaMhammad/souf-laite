interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">المساعدة والدعم</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-r from-purple-500 via-purple-600 to-indigo-600 rounded-2xl p-5 text-white shadow-lg">
          <h3 className="text-white mb-3">هل تحتاج مساعدة؟</h3>
          <p className="text-sm text-white/90 mb-4">نحن هنا لمساعدتك على مدار الساعة</p>
          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+966555789456" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">📞</span>
              <span className="text-xs text-white">اتصل بنا</span>
            </a>
            <a href="https://wa.me/966555789456" target="_blank" rel="noopener noreferrer" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">💬</span>
              <span className="text-xs text-white">واتساب</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كيف أطلب خدمة توصيل؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك طلب خدمة توصيل من خلال الضغط على زر "طلب جديد" في الشريط السفلي، ثم اختيار نوع الخدمة وملء بيانات الطرد والمستلم.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل الشحنات مؤمنة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، جميع شحناتنا مؤمنة بالكامل ومتتبعة على مدار الساعة لضمان وصولها بأمان.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل يمكنني إلغاء الطلب؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، يمكنك إلغاء الطلب قبل استلام المندوب للطرد دون أي رسوم إضافية.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي عند الاستلام. قريباً سنضيف طرق دفع إلكترونية.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كيف أتتبع شحنتي؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                سيتم إرسال رقم التتبع لك عبر الرسائل النصية فور استلام المندوب للطرد، ويمكنك متابعة الشحنة من خلال قسم "الطلبات".
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📧</span>
              <div>
                <p className="text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@souflaite.shop</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-gray-600">رقم الجوال</p>
                <p className="text-gray-800">+966 555 789 456</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">🌐</span>
              <div>
                <p className="text-gray-600">الموقع الإلكتروني</p>
                <a href="http://souflaite.shop" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
                  souflaite.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
          <h3 className="text-gray-800 mb-3">ساعات العمل</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">السبت - الخميس</span>
              <span className="text-gray-800">8:00 ص - 10:00 م</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">الجمعة</span>
              <span className="text-gray-800">2:00 م - 10:00 م</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
