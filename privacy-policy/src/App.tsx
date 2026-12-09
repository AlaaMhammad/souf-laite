export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 to-indigo-800 text-white p-6 shadow-2xl">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Souf laite</h1>
          <p className="text-purple-100">سياسة الخصوصية</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-4 py-8">
        <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-purple-100">
          <div className="space-y-8">
            {/* Introduction */}
            <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-6">
              <p className="text-sm text-purple-900 mb-2">
                <strong>آخر تحديث:</strong> 20 يناير 2026
              </p>
              <p className="text-sm text-purple-800 leading-relaxed">
                نحن في Souf laite نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك.
              </p>
            </div>

            {/* Section 1 */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">1</span>
                البيانات التي نجمعها
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-700 font-bold mb-2">
                    أ. البيانات الشخصية:
                  </p>
                  <ul className="list-disc list-inside text-sm text-gray-600 mr-6 space-y-1">
                    <li>الاسم الكامل</li>
                    <li>البريد الإلكتروني</li>
                    <li>رقم الجوال</li>
                    <li>عنوان الاستلام والتسليم</li>
                    <li>الصورة الشخصية (اختياري)</li>
                  </ul>
                </div>
                
                <div>
                  <p className="text-sm text-gray-700 font-bold mb-2">
                    ب. بيانات الاستخدام:
                  </p>
                  <ul className="list-disc list-inside text-sm text-gray-600 mr-6 space-y-1">
                    <li>تاريخ ووقت استخدام التطبيق</li>
                    <li>الصفحات والخدمات التي تتصفحها</li>
                    <li>نوع الجهاز ونظام التشغيل</li>
                    <li>عنوان IP</li>
                  </ul>
                </div>

                <div>
                  <p className="text-sm text-gray-700 font-bold mb-2">
                    ج. بيانات الشحنات:
                  </p>
                  <ul className="list-disc list-inside text-sm text-gray-600 mr-6 space-y-1">
                    <li>نوع الخدمة المطلوبة (عادي، سريع، مستعجل، VIP)</li>
                    <li>التاريخ والوقت المحدد للاستلام</li>
                    <li>عنوان الاستلام والتسليم بالتفصيل</li>
                    <li>معلومات المستلم (الاسم ورقم الهاتف)</li>
                    <li>معلومات الطرد (الوزن، النوع، المحتويات)</li>
                    <li>المبالغ المدفوعة وطريقة الدفع</li>
                    <li>رقم التتبع ومعلومات الشحنة</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">2</span>
                كيفية استخدام البيانات
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                نستخدم المعلومات المجمعة للأغراض التالية:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-6 space-y-1">
                <li>تنفيذ خدمات توصيل الطرود والشحنات</li>
                <li>التواصل معك بشأن شحناتك وحالة التوصيل</li>
                <li>تنسيق عملية الاستلام والتسليم مع المندوبين</li>
                <li>تحسين جودة خدماتنا وتجربة المستخدم</li>
                <li>إرسال إشعارات حول الشحنات والعروض (بموافقتك)</li>
                <li>معالجة المدفوعات والفواتير</li>
                <li>الامتثال للمتطلبات القانونية والجمركية</li>
                <li>حماية حقوقنا وحقوق مستخدمينا</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">3</span>
                مشاركة المعلومات
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                <strong className="text-gray-800">لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة.</strong> قد نشارك معلوماتك فقط في الحالات التالية:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-6 space-y-2">
                <li><strong className="text-gray-700">مندوبي التوصيل:</strong> لتنفيذ خدمة التوصيل وإيصال الطرود</li>
                <li><strong className="text-gray-700">شركات الشحن الشريكة:</strong> لتوصيل الطرود بين المدن</li>
                <li><strong className="text-gray-700">معالجات الدفع:</strong> لإتمام المعاملات المالية بشكل آمن</li>
                <li><strong className="text-gray-700">الامتثال القانوني:</strong> عند الطلب من الجهات الحكومية أو الجمركية</li>
                <li><strong className="text-gray-700">حماية الحقوق:</strong> لحماية حقوقنا القانونية أو سلامة المستخدمين</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">4</span>
                مدة تخزين البيانات
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                نحتفظ بمعلوماتك الشخصية طالما كان حسابك نشطاً أو حسب الحاجة لتقديم الخدمات. يتم الاحتفاظ ببيانات الشحنات والفواتير لمدة <strong className="text-gray-800">5 سنوات</strong> للامتثال للمتطلبات الضريبية والقانونية في المملكة العربية السعودية. بعد ذلك، يتم حذف البيانات أو إخفاء هويتها بشكل آمن.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">5</span>
                حماية البيانات
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                نطبق إجراءات أمنية متقدمة لحماية معلوماتك:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-6 space-y-1">
                <li>تشفير البيانات أثناء النقل والتخزين (SSL/TLS)</li>
                <li>أنظمة مصادقة قوية وآمنة</li>
                <li>مراقبة مستمرة للوصول غير المصرح به</li>
                <li>تحديثات أمنية منتظمة</li>
                <li>تدريب الموظفين والمندوبين على حماية البيانات</li>
                <li>تأمين شامل على جميع الشحنات</li>
              </ul>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">6</span>
                حقوقك
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                لديك الحقوق التالية بخصوص بياناتك الشخصية:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-6 space-y-2">
                <li><strong className="text-gray-700">حق الوصول:</strong> طلب نسخة من بياناتك الشخصية</li>
                <li><strong className="text-gray-700">حق التصحيح:</strong> تحديث أو تصحيح معلوماتك غير الدقيقة</li>
                <li><strong className="text-gray-700">حق الحذف:</strong> طلب حذف حسابك وجميع بياناتك (عبر الإعدادات)</li>
                <li><strong className="text-gray-700">حق الاعتراض:</strong> الاعتراض على معالجة بياناتك لأغراض معينة</li>
                <li><strong className="text-gray-700">حق نقل البيانات:</strong> الحصول على بياناتك بصيغة قابلة للاستخدام</li>
                <li><strong className="text-gray-700">حق سحب الموافقة:</strong> سحب موافقتك على معالجة بياناتك في أي وقت</li>
              </ul>
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                لممارسة أي من هذه الحقوق، يرجى التواصل معنا على البريد الإلكتروني أدناه.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">7</span>
                الكوكيز والتقنيات المشابهة
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                نستخدم الكوكيز (Cookies) وتقنيات تتبع مشابهة لـ:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-6 space-y-1">
                <li>تذكر تفضيلاتك وإعداداتك</li>
                <li>تتبع شحناتك وإظهار حالتها الحالية</li>
                <li>تحليل كيفية استخدامك للتطبيق</li>
                <li>تحسين أداء وسرعة التطبيق</li>
              </ul>
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                يمكنك التحكم في الكوكيز من خلال إعدادات المتصفح أو التطبيق.
              </p>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">8</span>
                خصوصية الأطفال
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                تطبيقنا غير موجه للأطفال دون سن 18 عاماً. لا نجمع عن عمد معلومات شخصية من الأطفال. إذا علمنا أننا جمعنا بيانات من طفل، سنقوم بحذفها فوراً.
              </p>
            </div>

            {/* Section 9 */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">9</span>
                التحديثات على السياسة
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                قد نقوم بتحديث هذه السياسة من وقت لآخر لتعكس التغييرات في ممارساتنا أو المتطلبات القانونية. سنخطرك بأي تغييرات جوهرية عبر:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-6 space-y-1">
                <li>إشعار داخل التطبيق</li>
                <li>البريد الإلكتروني المسجل</li>
                <li>رسالة نصية (للتغييرات المهمة)</li>
              </ul>
            </div>

            {/* Section 10 */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">10</span>
                القانون الحاكم
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                هذه السياسة تخضع لقوانين المملكة العربية السعودية وأنظمة حماية البيانات الشخصية المعمول بها، بما في ذلك اللوائح المتعلقة بالشحن والنقل بين المدن.
              </p>
            </div>

            {/* Contact Section */}
            <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-2xl">📧</span>
                للتواصل بخصوص الخصوصية
              </h3>
              <div className="space-y-3 text-sm">
                <p className="text-gray-700">
                  <strong>البريد الإلكتروني:</strong>{' '}
                  <a href="mailto:privacy@souflaite.shop" className="text-purple-600 hover:text-purple-700 underline font-medium">
                    privacy@souflaite.shop
                  </a>
                </p>
                <p className="text-gray-700">
                  <strong>الهاتف:</strong>{' '}
                  <a href="tel:+966555789456" className="text-purple-600 hover:text-purple-700 font-medium">
                    +966 555 789 456
                  </a>
                </p>
                <p className="text-gray-700">
                  <strong>الموقع الإلكتروني:</strong>{' '}
                  <a href="http://souflaite.shop" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 underline font-medium">
                    souflaite.shop
                  </a>
                </p>
                <p className="text-gray-700 mt-4">
                  <strong>سياسة الخصوصية متاحة دائماً على:</strong>{' '}
                  <a href="http://souflaite.shop/privacy" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 underline font-medium">
                    souflaite.shop/privacy
                  </a>
                </p>
              </div>
            </div>

            {/* Warning Notice */}
            <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5">
              <p className="text-sm text-amber-900 leading-relaxed">
                <span className="text-xl mr-2">⚠️</span>
                <strong>ملاحظة مهمة:</strong> لا نتحمل مسؤولية محتويات الطرود المرسلة. يجب على المرسل التأكد من أن محتويات الطرد لا تشمل مواد محظورة أو خطرة. نحتفظ بالحق في فحص الطرود للامتثال للوائح الشحن والقوانين المحلية.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-purple-700 to-indigo-800 text-white text-center p-6 mt-8">
        <p className="text-sm text-purple-100">
          © 2026 Souf laite. جميع الحقوق محفوظة.
        </p>
        <p className="text-xs text-purple-200 mt-2">
          نضمن لك الثقة والأمانة في جميع خدماتنا 🛡️
        </p>
      </div>
    </div>
  );
}
