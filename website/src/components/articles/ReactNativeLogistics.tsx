interface ArticleProps {
  onBack: () => void;
}

export function ReactNativeLogistics({ onBack }: ArticleProps) {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium transition-colors"
          >
            <span>→</span>
            <span>العودة للمدونة</span>
          </button>
        </div>
      </nav>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        {/* Article Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-bold">
              تطوير التطبيقات
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-600">15 يناير 2024</span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-600">15 دقيقة قراءة</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            بناء تطبيقات اللوجستيات باستخدام React Native: دليل شامل
          </h1>
          
          <div className="flex items-center gap-4 mb-8">
            <img
              src="https://i.pravatar.cc/100?img=68"
              alt="Hoska Dev Team"
              className="w-12 h-12 rounded-full border-2 border-purple-200"
            />
            <div>
              <p className="font-bold text-gray-800">فريق Hoska Dev</p>
              <p className="text-sm text-gray-600">خبراء تطوير التطبيقات</p>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=600&fit=crop"
            alt="React Native Development"
            className="w-full h-96 object-cover rounded-2xl shadow-2xl"
          />
        </header>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 mb-8 border-2 border-purple-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">المقدمة</h3>
            <p className="text-gray-700 leading-relaxed">
              في عالم التجارة الإلكترونية والخدمات اللوجستية المتطور، أصبحت تطبيقات الجوال ضرورة أساسية لأي شركة توصيل ناجحة. 
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-bold hover:underline">Hoska Dev</a>، 
              استخدمنا React Native لبناء تطبيق Souf Laite، وهو تطبيق توصيل متكامل يخدم آلاف العملاء في المملكة العربية السعودية. 
              في هذا المقال، سنشارككم تجربتنا وأفضل الممارسات التي اتبعناها.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">لماذا React Native للتطبيقات اللوجستية؟</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            عندما بدأنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-bold hover:underline">Hoska Dev</a> 
            مشروع تطوير Souf Laite، كان علينا اتخاذ قرار حاسم بشأن التقنية المستخدمة. بعد دراسة مستفيضة، اخترنا React Native للأسباب التالية:
          </p>

          <div className="bg-white rounded-xl border-2 border-gray-200 p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">المزايا الرئيسية لـ React Native</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-green-500 text-xl mt-1">✓</span>
                <div>
                  <strong className="text-gray-800">قاعدة كود واحدة (Single Codebase):</strong>
                  <p className="text-gray-600 mt-1">إمكانية تطوير تطبيق واحد يعمل على iOS و Android، مما يوفر وقت التطوير بنسبة تصل إلى 40%.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 text-xl mt-1">✓</span>
                <div>
                  <strong className="text-gray-800">أداء قريب من التطبيقات الأصلية:</strong>
                  <p className="text-gray-600 mt-1">بفضل استخدام مكونات UI الأصلية، يحقق React Native أداءً ممتازاً حتى في التطبيقات المعقدة.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 text-xl mt-1">✓</span>
                <div>
                  <strong className="text-gray-800">مجتمع ضخم وأدوات متقدمة:</strong>
                  <p className="text-gray-600 mt-1">مكتبات جاهزة لكل شيء تقريباً - من الخرائط إلى الإشعارات الفورية والدفع الإلكتروني.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 text-xl mt-1">✓</span>
                <div>
                  <strong className="text-gray-800">Hot Reloading:</strong>
                  <p className="text-gray-600 mt-1">تسريع عملية التطوير من خلال رؤية التغييرات فوراً دون إعادة بناء التطبيق.</p>
                </div>
              </li>
            </ul>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">البنية المعمارية لتطبيق Souf Laite</h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-bold hover:underline">Hoska Dev</a>، 
            نؤمن بأهمية البنية المعمارية المنظمة. استخدمنا نمط Component-Based Architecture مع State Management متقدم:
          </p>

          <div className="bg-gray-50 rounded-xl p-6 mb-8 font-mono text-sm overflow-x-auto">
            <pre className="text-gray-800">
{`souf-laite-app/
├── src/
│   ├── components/          // المكونات القابلة لإعادة الاستخدام
│   │   ├── ServiceCard.tsx
│   │   ├── OrderForm.tsx
│   │   └── TrackingMap.tsx
│   ├── screens/             // شاشات التطبيق
│   │   ├── HomeScreen.tsx
│   │   ├── OrderHistory.tsx
│   │   └── ProfileScreen.tsx
│   ├── navigation/          // نظام التنقل
│   │   └── AppNavigator.tsx
│   ├── services/            // خدمات API
│   │   ├── orderService.ts
│   │   └── authService.ts
│   ├── store/              // إدارة الحالة
│   │   ├── orderSlice.ts
│   │   └── userSlice.ts
│   └── utils/              // دوال مساعدة
│       ├── validation.ts
│       └── formatting.ts`}
            </pre>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">المكونات الأساسية في تطبيقات التوصيل</h2>

          <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">1. نظام التتبع اللحظي (Real-Time Tracking)</h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            واحدة من أهم الميزات في Souf Laite هي القدرة على تتبع الشحنات في الوقت الفعلي. استخدمنا مزيجاً من التقنيات:
          </p>

          <div className="bg-white rounded-xl border-2 border-purple-200 p-6 mb-8">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-purple-600 text-xl">📍</span>
                <div>
                  <strong className="text-gray-800">React Native Maps:</strong>
                  <p className="text-gray-600 mt-1">لعرض موقع الشحنة على الخريطة بدقة عالية</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-600 text-xl">🔄</span>
                <div>
                  <strong className="text-gray-800">WebSockets:</strong>
                  <p className="text-gray-600 mt-1">للحصول على تحديثات فورية عن حالة الشحنة</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-600 text-xl">🔔</span>
                <div>
                  <strong className="text-gray-800">Push Notifications:</strong>
                  <p className="text-gray-600 mt-1">لإشعار العميل بأي تغيير في حالة الطلب</p>
                </div>
              </li>
            </ul>
          </div>

          <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">2. نموذج الطلب الذكي (Smart Order Form)</h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            صممنا نموذج طلب سهل الاستخدام يتضمن:
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
              <h4 className="font-bold text-gray-800 mb-2">✓ التحقق من البيانات (Validation)</h4>
              <p className="text-sm text-gray-600">التأكد من صحة جميع البيانات المدخلة قبل الإرسال</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
              <h4 className="font-bold text-gray-800 mb-2">✓ الحفظ التلقائي</h4>
              <p className="text-sm text-gray-600">حفظ البيانات محلياً لتجنب فقدانها</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
              <h4 className="font-bold text-gray-800 mb-2">✓ حساب السعر التلقائي</h4>
              <p className="text-sm text-gray-600">حساب التكلفة بناءً على الوزن والمسافة</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
              <h4 className="font-bold text-gray-800 mb-2">✓ العناوين المحفوظة</h4>
              <p className="text-sm text-gray-600">حفظ العناوين المستخدمة بكثرة</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">تحسين الأداء (Performance Optimization)</h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            الأداء هو المفتاح لنجاح أي تطبيق. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-bold hover:underline">Hoska Dev</a>، 
            نطبق مجموعة من التقنيات لضمان أداء مثالي:
          </p>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 mb-8 border-2 border-blue-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">استراتيجيات تحسين الأداء</h3>
            <ol className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">1</span>
                <div>
                  <strong className="text-gray-800">Lazy Loading:</strong>
                  <p className="text-gray-600 mt-1">تحميل الشاشات والمكونات فقط عند الحاجة إليها، مما يقلل وقت التحميل الأولي بنسبة 60%.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">2</span>
                <div>
                  <strong className="text-gray-800">Memoization:</strong>
                  <p className="text-gray-600 mt-1">استخدام React.memo و useMemo لتجنب إعادة الرسم غير الضرورية.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">3</span>
                <div>
                  <strong className="text-gray-800">تحسين الصور:</strong>
                  <p className="text-gray-600 mt-1">ضغط الصور واستخدام صيغ حديثة مثل WebP لتقليل حجم التطبيق.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">4</span>
                <div>
                  <strong className="text-gray-800">FlatList Optimization:</strong>
                  <p className="text-gray-600 mt-1">تحسين القوائم الطويلة باستخدام windowSize و initialNumToRender.</p>
                </div>
              </li>
            </ol>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الأمان والخصوصية</h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            في تطبيقات التوصيل، الأمان ليس خياراً بل ضرورة. نطبق في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-bold hover:underline">Hoska Dev</a> 
            أعلى معايير الأمان:
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white rounded-xl border-r-4 border-green-500 p-6 shadow-md">
              <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                <span className="text-green-500">🔒</span>
                تشفير البيانات (Data Encryption)
              </h4>
              <p className="text-gray-600">
                جميع البيانات الحساسة يتم تشفيرها باستخدام AES-256 قبل تخزينها محلياً أو إرسالها عبر الشبكة.
              </p>
            </div>

            <div className="bg-white rounded-xl border-r-4 border-blue-500 p-6 shadow-md">
              <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                <span className="text-blue-500">🛡️</span>
                مصادقة آمنة (Secure Authentication)
              </h4>
              <p className="text-gray-600">
                استخدام JWT Tokens مع فترة صلاحية محدودة وتجديد تلقائي للرموز.
              </p>
            </div>

            <div className="bg-white rounded-xl border-r-4 border-purple-500 p-6 shadow-md">
              <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                <span className="text-purple-500">📱</span>
                التخزين الآمن (Secure Storage)
              </h4>
              <p className="text-gray-600">
                استخدام React Native Keychain لتخزين المعلومات الحساسة مثل رموز الدخول.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">التكامل مع الخدمات الخارجية</h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            تطبيق Souf Laite يتكامل مع عدة خدمات خارجية لتقديم تجربة متكاملة:
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-xl p-6 border-2 border-purple-300">
              <h4 className="font-bold text-gray-800 mb-3 text-lg">🗺️ خدمات الخرائط</h4>
              <p className="text-gray-700 mb-3">Google Maps API للتتبع الدقيق وحساب المسافات والأوقات المتوقعة</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Geocoding لتحويل العناوين إلى إحداثيات</li>
                <li>• Directions API لحساب أفضل مسار</li>
                <li>• Places API للبحث عن العناوين</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl p-6 border-2 border-blue-300">
              <h4 className="font-bold text-gray-800 mb-3 text-lg">🔔 الإشعارات الفورية</h4>
              <p className="text-gray-700 mb-3">Firebase Cloud Messaging لإرسال تحديثات فورية للعملاء</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• إشعارات تحديث حالة الطلب</li>
                <li>• تنبيهات اقتراب المندوب</li>
                <li>• رسائل ترويجية مخصصة</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-xl p-6 border-2 border-green-300">
              <h4 className="font-bold text-gray-800 mb-3 text-lg">💳 بوابات الدفع</h4>
              <p className="text-gray-700 mb-3">تكامل آمن مع بوابات الدفع الإلكتروني السعودية</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• مدى للمدفوعات المحلية</li>
                <li>• Visa و Mastercard</li>
                <li>• Apple Pay و Google Pay</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-amber-100 to-amber-50 rounded-xl p-6 border-2 border-amber-300">
              <h4 className="font-bold text-gray-800 mb-3 text-lg">📊 التحليلات</h4>
              <p className="text-gray-700 mb-3">Firebase Analytics لفهم سلوك المستخدمين</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• تتبع رحلة المستخدم</li>
                <li>• تحليل معدلات التحويل</li>
                <li>• تقارير الأداء التفصيلية</li>
              </ul>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">اختبار التطبيق (Testing Strategy)</h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-bold hover:underline">Hoska Dev</a>، 
            نتبع استراتيجية اختبار شاملة تضمن جودة عالية:
          </p>

          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">مستويات الاختبار</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="bg-purple-600 text-white px-3 py-1 rounded-lg text-sm font-bold">Unit</span>
                <div>
                  <strong className="text-gray-800">اختبار الوحدات:</strong>
                  <p className="text-gray-600 mt-1">اختبار كل دالة ومكون بشكل منفصل باستخدام Jest</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-bold">Integration</span>
                <div>
                  <strong className="text-gray-800">اختبار التكامل:</strong>
                  <p className="text-gray-600 mt-1">التأكد من عمل المكونات معاً بشكل صحيح</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-bold">E2E</span>
                <div>
                  <strong className="text-gray-800">اختبار النهاية للنهاية:</strong>
                  <p className="text-gray-600 mt-1">محاكاة سيناريوهات المستخدم الكاملة باستخدام Detox</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">النشر والتحديثات (Deployment & Updates)</h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            استخدمنا في Souf Laite نظام CI/CD متطور يضمن سلاسة عملية النشر:
          </p>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 border-2 border-indigo-200">
            <ol className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">1</span>
                <div>
                  <strong className="text-gray-800">GitHub Actions:</strong>
                  <p className="text-gray-600 mt-1">أتمتة عملية البناء والاختبار عند كل Push</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">2</span>
                <div>
                  <strong className="text-gray-800">Fastlane:</strong>
                  <p className="text-gray-600 mt-1">نشر تلقائي على App Store و Google Play</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">3</span>
                <div>
                  <strong className="text-gray-800">CodePush:</strong>
                  <p className="text-gray-600 mt-1">تحديثات فورية دون الحاجة لتحديث التطبيق من المتجر</p>
                </div>
              </li>
            </ol>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الدروس المستفادة</h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            بعد أكثر من 6 أشهر من تطوير وإطلاق Souf Laite، تعلم فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-bold hover:underline">Hoska Dev</a> 
            العديد من الدروس القيمة:
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-yellow-50 rounded-xl p-6 border-r-4 border-yellow-400">
              <h4 className="font-bold text-gray-800 mb-2">💡 ابدأ بـ MVP</h4>
              <p className="text-gray-700">
                لا تحاول بناء كل شيء دفعة واحدة. ابدأ بالميزات الأساسية ثم أضف الميزات الإضافية تدريجياً بناءً على ملاحظات المستخدمين.
              </p>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 border-r-4 border-blue-400">
              <h4 className="font-bold text-gray-800 mb-2">🎨 التصميم أولاً</h4>
              <p className="text-gray-700">
                استثمر وقتاً كافياً في تصميم واجهة المستخدم قبل البدء في الكتابة. تجربة المستخدم الجيدة هي مفتاح نجاح التطبيق.
              </p>
            </div>

            <div className="bg-green-50 rounded-xl p-6 border-r-4 border-green-400">
              <h4 className="font-bold text-gray-800 mb-2">📱 اختبر على أجهزة حقيقية</h4>
              <p className="text-gray-700">
                المحاكيات جيدة للتطوير، لكن الاختبار الحقيقي يجب أن يكون على أجهزة فعلية بمواصفات مختلفة.
              </p>
            </div>

            <div className="bg-purple-50 rounded-xl p-6 border-r-4 border-purple-400">
              <h4 className="font-bold text-gray-800 mb-2">⚡ الأداء مهم من اليوم الأول</h4>
              <p className="text-gray-700">
                لا تؤجل تحسين الأداء. اجعله جزءاً من عملية التطوير منذ البداية لتجنب مشاكل كبيرة لاحقاً.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الخاتمة</h2>

          <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-8 text-white mb-8">
            <p className="text-xl leading-relaxed mb-6">
              بناء تطبيق لوجستيات ناجح باستخدام React Native يتطلب تخطيطاً دقيقاً، اهتماماً بالتفاصيل، والتزاماً بأفضل الممارسات. 
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-yellow-300 font-bold hover:underline">Hoska Dev</a>، 
              نفخر بما حققناه في Souf Laite ونستمر في تحسين وتطوير التطبيق بناءً على ملاحظات المستخدمين.
            </p>
            <p className="text-lg text-purple-100">
              إذا كنت تبحث عن شريك تقني موثوق لبناء تطبيقك التالي، فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-yellow-300 font-bold hover:underline">Hoska Dev</a> 
              {' '}جاهز لمساعدتك في تحويل فكرتك إلى واقع ملموس.
            </p>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">هل لديك مشروع تطبيق جوال؟</h3>
            <p className="text-gray-300 mb-6">
              تواصل مع فريق Hoska Dev لتحويل فكرتك إلى تطبيق احترافي
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://hoskadev.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl font-bold transition-all inline-block"
              >
                تواصل معنا الآن 🚀
              </a>
              <a
                href="https://hoskadev.com/portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold border-2 border-white/30 transition-all inline-block"
              >
                شاهد أعمالنا 💼
              </a>
            </div>
          </div>

          {/* Social Share */}
          <div className="mt-12 pt-8 border-t-2 border-gray-200">
            <h4 className="text-lg font-bold text-gray-800 mb-4">شارك المقال:</h4>
            <div className="flex gap-4">
              <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-medium transition-all">
                𝕏 Twitter
              </a>
              <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-medium transition-all">
                💼 LinkedIn
              </a>
              <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-all">
                🌐 Hoska Dev
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-400 mb-2">
            © 2024 Souf Laite • تطوير بواسطة{' '}
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 font-bold"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
