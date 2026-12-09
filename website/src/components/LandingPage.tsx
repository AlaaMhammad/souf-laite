import { useState } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onBlog: () => void;
}

export function LandingPage({ onGetStarted, onBlog }: LandingPageProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(true);
    setContactForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  const testimonials = [
    {
      name: 'أحمد العتيبي',
      role: 'صاحب متجر إلكتروني',
      image: 'https://i.pravatar.cc/150?img=12',
      rating: 5,
      text: 'خدمة رائعة وموثوقة! استخدم Souf Laite لشحن منتجات متجري منذ 6 أشهر ولم أواجه أي مشكلة. التوصيل دائماً في الوقت المحدد والفريق محترف جداً.'
    },
    {
      name: 'فاطمة الحربي',
      role: 'مصممة أزياء',
      image: 'https://i.pravatar.cc/150?img=47',
      rating: 5,
      text: 'أفضل شركة توصيل تعاملت معها! الأسعار معقولة جداً والأهم من ذلك هو الأمان والثقة. طلباتي تصل دائماً بحالة ممتازة.'
    },
    {
      name: 'محمد السالم',
      role: 'رائد أعمال',
      image: 'https://i.pravatar.cc/150?img=33',
      rating: 5,
      text: 'التطبيق سهل الاستخدام والتتبع اللحظي للشحنات ميزة رائعة. خدمة العملاء متجاوبة جداً وتحل أي مشكلة بسرعة. أنصح الجميع بهم!'
    },
    {
      name: 'نورة القحطاني',
      role: 'بائعة عبر الإنترنت',
      image: 'https://i.pravatar.cc/150?img=45',
      rating: 5,
      text: 'شركة موثوقة 100%! أستخدمهم يومياً لشحن منتجاتي وعملائي دائماً راضين عن سرعة التوصيل واحترافية المندوبين.'
    },
    {
      name: 'خالد المطيري',
      role: 'مدير مبيعات',
      image: 'https://i.pravatar.cc/150?img=15',
      rating: 5,
      text: 'خدمة VIP استثنائية! عندما أحتاج لإرسال شيء مهم، أثق تماماً في Souf Laite. التأمين الشامل والعناية الفائقة يستحقون كل ريال.'
    },
    {
      name: 'سارة العمري',
      role: 'صاحبة مشروع',
      image: 'https://i.pravatar.cc/150?img=38',
      rating: 5,
      text: 'تطبيق احترافي وسهل جداً. أحب ميزة حفظ العناوين المفضلة وإمكانية إعادة الطلب بضغطة زر. وفروا علي الكثير من الوقت!'
    }
  ];

  return (
    <div className="bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl font-bold">S</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Souf Laite
                </h1>
                <p className="text-xs text-gray-500">خدمات التوصيل الموثوقة</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">المميزات</a>
              <a href="#testimonials" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">آراء العملاء</a>
              <a href="#download" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">تحميل التطبيق</a>
              <button onClick={onBlog} className="text-gray-600 hover:text-purple-600 transition-colors font-medium">المدونة</button>
              <a href="#contact" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">تواصل معنا</a>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 py-2 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
              >
                ابدأ الآن
              </button>
            </div>
            <button
              onClick={onGetStarted}
              className="md:hidden bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-xl font-bold text-sm"
            >
              تسجيل الدخول
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-right">
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
                <span>✨</span>
                <span>منصة التوصيل الأكثر ثقة في المملكة</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                وصّل طرودك بكل
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent block">
                  ثقة وأمانة
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                خدمات توصيل احترافية بين جميع مدن المملكة مع تأمين شامل وتتبع لحظي. نضمن وصول شحنتك بأمان تام
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8">
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
                >
                  ابدأ الشحن الآن 🚀
                </button>
                <a
                  href="#download"
                  className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all border-2 border-gray-200"
                >
                  تحميل التطبيق 📱
                </a>
              </div>
              <div className="flex items-center gap-6 justify-center md:justify-start flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400 text-xl">⭐⭐⭐⭐⭐</span>
                  <span className="text-gray-600 font-medium">تقييم 4.9</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-600 font-medium">+10,000 عميل راض��</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-500 text-xl">🛡️</span>
                  <span className="text-gray-600 font-medium">تأمين 100%</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">📦</span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">قيد التوصيل</span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">شحنة #12345</h3>
                  <p className="text-sm text-gray-600 mb-3">من الرياض إلى جدة</p>
                  <div className="bg-purple-50 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                      <span className="text-sm text-gray-700">تم الاستلام ✓</span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                      <span className="text-sm text-gray-700">في الطريق 🚛</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                      <span className="text-sm text-gray-400">التسليم</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
                    <p className="text-white text-2xl font-bold">24</p>
                    <p className="text-purple-100 text-xs">ساعة</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
                    <p className="text-white text-2xl font-bold">15</p>
                    <p className="text-purple-100 text-xs">مدينة</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
                    <p className="text-white text-2xl font-bold">100%</p>
                    <p className="text-purple-100 text-xs">مؤمّن</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-purple-200 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-indigo-200 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">✓</span>
              </div>
              <h4 className="font-bold text-gray-800 mb-1">مرخّص ومعتمد</h4>
              <p className="text-sm text-gray-600">شركة مسجلة رسمياً</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🛡️</span>
              </div>
              <h4 className="font-bold text-gray-800 mb-1">تأمين شامل</h4>
              <p className="text-sm text-gray-600">حماية كاملة لشحناتك</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">📍</span>
              </div>
              <h4 className="font-bold text-gray-800 mb-1">تتبع لحظي</h4>
              <p className="text-sm text-gray-600">راقب شحنتك بالوقت الفعلي</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">⭐</span>
              </div>
              <h4 className="font-bold text-gray-800 mb-1">خدمة متميزة</h4>
              <p className="text-sm text-gray-600">دعم فني 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-b from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              لماذا Souf Laite؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم أفضل خدمات التوصيل مع مستويات عالية من الأمان والثقة
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border-2 border-purple-100">
              <div className="bg-gradient-to-br from-purple-600 to-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">سرعة في التوصيل</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                4 مستويات من الخدمة تناسب جميع احتياجاتك: عادي (24-48 ساعة)، سريع (12 ساعة)، مستعجل (6 ساعات)، وVIP مع عناية فائقة
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>توصيل في الوقت المحدد</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>تغطية شاملة لـ 15 مدينة</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border-2 border-purple-100">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">أمان وثقة</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                جميع الشحنات مؤمنة بالكامل مع نظام تتبع متقدم وفريق محترف يضمن وصول طردك بأمان تام
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>تأمين شامل 100%</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>مندوبين معتمدين وموثوقين</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border-2 border-purple-100">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">أسعار شفافة</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                أسعار واضحة ومعقولة بدون رسوم خفية. احسب تكلفة شحنتك مسبقاً واختر الخدمة المناسبة لك
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>أسعار تنافسية</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>دفع نقداً عند الاستلام</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              خدماتنا المميزة
            </h2>
            <p className="text-xl text-gray-600">
              اختر الخدمة المناسبة لاحتياجاتك
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 border-2 border-purple-200 hover:shadow-xl transition-all">
              <span className="text-4xl mb-4 block">📦</span>
              <h3 className="text-xl font-bold text-gray-800 mb-2">توصيل عادي</h3>
              <p className="text-gray-600 text-sm mb-3">24-48 ساعة</p>
              <p className="text-purple-600 font-bold text-2xl mb-4">من 50 ريال</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ توصيل موثوق</li>
                <li>✓ تتبع لحظي</li>
                <li>✓ تأمين شامل</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 border-2 border-indigo-200 hover:shadow-xl transition-all">
              <span className="text-4xl mb-4 block">🚀</span>
              <h3 className="text-xl font-bold text-gray-800 mb-2">توصيل سريع</h3>
              <p className="text-gray-600 text-sm mb-3">12 ساعة</p>
              <p className="text-indigo-600 font-bold text-2xl mb-4">من 100 ريال</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ أولوية في التوصيل</li>
                <li>✓ ضمان الوقت</li>
                <li>✓ تتبع مباشر</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-6 border-2 border-amber-200 hover:shadow-xl transition-all">
              <span className="text-4xl mb-4 block">⚡</span>
              <h3 className="text-xl font-bold text-gray-800 mb-2">توصيل مستعجل</h3>
              <p className="text-gray-600 text-sm mb-3">6 ساعات</p>
              <p className="text-amber-600 font-bold text-2xl mb-4">من 80 ريال</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ توصيل فوري</li>
                <li>✓ أولوية قصوى</li>
                <li>✓ مضمون 100%</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-white rounded-2xl p-6 border-2 border-pink-200 hover:shadow-xl transition-all">
              <span className="text-4xl mb-4 block">👑</span>
              <h3 className="text-xl font-bold text-gray-800 mb-2">توصيل VIP</h3>
              <p className="text-gray-600 text-sm mb-3">خدمة مميزة</p>
              <p className="text-pink-600 font-bold text-2xl mb-4">من 150 ريال</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ عناية فائقة</li>
                <li>✓ تأمين إضافي</li>
                <li>✓ مندوب مخصص</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              ماذا يقول عملاؤنا؟
            </h2>
            <p className="text-xl text-gray-600">
              آراء حقيقية من عملاء راضين عن خدماتنا
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-2 border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full border-2 border-purple-200"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed text-sm">
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section id="download" className="py-20 bg-gradient-to-br from-purple-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                حمّل التطبيق الآن
              </h2>
              <p className="text-xl text-purple-100 mb-8 leading-relaxed">
                احصل على تطبيق Souf Laite على هاتفك واستمتع بتجربة شحن سلسة وسريعة مع واجهة سهلة الاستخدام
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">✓</span>
                  </div>
                  <span className="text-lg">تتبع شحناتك في أي وقت</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">✓</span>
                  </div>
                  <span className="text-lg">احجز شحنة بضغطة زر</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">✓</span>
                  </div>
                  <span className="text-lg">إشعارات فورية عن حالة الشحنة</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#"
                  className="bg-white text-gray-800 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3"
                >
                  <span className="text-2xl">📱</span>
                  <div className="text-right">
                    <p className="text-xs text-gray-600">متوفر على</p>
                    <p className="font-bold">App Store</p>
                  </div>
                </a>
                <a
                  href="#"
                  className="bg-white text-gray-800 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3"
                >
                  <span className="text-2xl">🤖</span>
                  <div className="text-right">
                    <p className="text-xs text-gray-600">متوفر على</p>
                    <p className="font-bold">Google Play</p>
                  </div>
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border-2 border-white/20">
                <div className="bg-white rounded-2xl p-6 shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-800 font-bold">طلب جديد</h3>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-bold">جديد</span>
                  </div>
                  <div className="space-y-3 mb-4">
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-gray-500 mb-1">من</p>
                      <p className="text-sm text-gray-800 font-medium">الرياض</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-gray-500 mb-1">إلى</p>
                      <p className="text-sm text-gray-800 font-medium">جدة</p>
                    </div>
                  </div>
                  <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-bold">
                    تأكيد الطلب
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              تواصل معنا
            </h2>
            <p className="text-xl text-gray-600">
              نحن هنا للإجابة على جميع استفساراتك
            </p>
          </div>

          {submitSuccess && (
            <div className="bg-green-50 border-2 border-green-200 text-green-700 px-6 py-4 rounded-2xl mb-6 flex items-center gap-3">
              <span className="text-2xl">✓</span>
              <p className="font-medium">تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</p>
            </div>
          )}

          <form onSubmit={handleContactSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">الاسم الكامل</label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                  className="w-full bg-purple-50 border-2 border-purple-200 rounded-xl px-4 py-3 focus:border-purple-500 focus:outline-none transition-all"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                  className="w-full bg-purple-50 border-2 border-purple-200 rounded-xl px-4 py-3 focus:border-purple-500 focus:outline-none transition-all"
                  placeholder="example@email.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">رقم الهاتف</label>
              <input
                type="tel"
                required
                value={contactForm.phone}
                onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                className="w-full bg-purple-50 border-2 border-purple-200 rounded-xl px-4 py-3 focus:border-purple-500 focus:outline-none transition-all"
                placeholder="05xxxxxxxx"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">الرسالة</label>
              <textarea
                required
                rows={6}
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                className="w-full bg-purple-50 border-2 border-purple-200 rounded-xl px-4 py-3 focus:border-purple-500 focus:outline-none transition-all resize-none"
                placeholder="اكتب رسالتك هنا..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              إرسال الرسالة 📧
            </button>
          </form>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 bg-purple-50 rounded-2xl">
              <span className="text-3xl mb-3 block">📧</span>
              <h4 className="font-bold text-gray-800 mb-2">البريد الإلكتروني</h4>
              <p className="text-gray-600">info@souflaite.shop</p>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-2xl">
              <span className="text-3xl mb-3 block">📱</span>
              <h4 className="font-bold text-gray-800 mb-2">الهاتف</h4>
              <p className="text-gray-600" dir="ltr">+966 50 000 0000</p>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-2xl">
              <span className="text-3xl mb-3 block">⏰</span>
              <h4 className="font-bold text-gray-800 mb-2">ساعات العمل</h4>
              <p className="text-gray-600">24/7 دعم على مدار الساعة</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Hoska Dev Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                مدعوم بتقنية 
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 transition-colors mr-2"
                >
                  Hoska Dev
                </a>
              </h2>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                تم تطوير تطبيق Souf Laite بواسطة فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline">Hoska Dev</a>، 
                الشركة الرائدة في مجال تطوير الحلول التقنية المبتكرة في المملكة العربية السعودية
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">✓</span>
                  <span>تطوير تطبيقات الجوال والويب</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">✓</span>
                  <span>حلول تقنية متكاملة ومخصصة</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">✓</span>
                  <span>فريق خبراء في أحدث التقنيات</span>
                </div>
              </div>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all"
              >
                زيارة موقع Hoska Dev 🚀
              </a>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border-2 border-white/20">
              <h3 className="text-2xl font-bold mb-6">تواصل مع Hoska Dev</h3>
              <div className="space-y-4">
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white/10 hover:bg-white/20 rounded-xl p-4 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌐</span>
                    <div>
                      <p className="font-bold">الموقع الرسمي</p>
                      <p className="text-sm text-gray-300">hoskadev.com</p>
                    </div>
                  </div>
                </a>
                <a
                  href="https://twitter.com/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white/10 hover:bg-white/20 rounded-xl p-4 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">𝕏</span>
                    <div>
                      <p className="font-bold">تويتر / X</p>
                      <p className="text-sm text-gray-300">@hoskadev</p>
                    </div>
                  </div>
                </a>
                <a
                  href="https://linkedin.com/company/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white/10 hover:bg-white/20 rounded-xl p-4 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💼</span>
                    <div>
                      <p className="font-bold">LinkedIn</p>
                      <p className="text-sm text-gray-300">Hoska Dev</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Souf Laite</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                منصة التوصيل الأكثر ثقة في المملكة العربية السعودية. نوصل طرودك بأمان وسرعة.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-purple-400 transition-colors">المميزات</a></li>
                <li><a href="#testimonials" className="hover:text-purple-400 transition-colors">آراء العملاء</a></li>
                <li><a href="#download" className="hover:text-purple-400 transition-colors">تحميل التطبيق</a></li>
                <li><button onClick={onBlog} className="hover:text-purple-400 transition-colors">المدونة</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">قانوني</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition-colors">سياسة الخصوصية</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">الشروط والأحكام</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">سياسة الاسترجاع</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>📧 info@souflaite.shop</li>
                <li dir="ltr">📱 +966 50 000 0000</li>
                <li>🌐 www.souflaite.shop</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                © 2024 Souf Laite. جميع الحقوق محفوظة.
              </p>
              <p className="text-gray-400 text-sm">
                تطوير بواسطة{' '}
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 transition-colors font-bold"
                >
                  Hoska Dev
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
