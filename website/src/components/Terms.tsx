interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-sm text-purple-900">
              <strong>آخر تحديث:</strong> 20 يناير 2026
            </p>
            <p className="text-sm text-purple-800 mt-2">
              مرحباً بك في تطبيق Souf laite لخدمات توصيل الطرود بين المدن. باستخدامك للتطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدامك لتطبيق Souf laite، سواء كزائر أو مستخدم مسجل، فإنك توافق على الالتزام بهذه الشروط والأحكام وسياسة الخصوصية الخاصة بنا. إذا لم توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">2. وصف الخدمات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              Souf laite منصة تقنية توفر خدمات توصيل الطرود والشحنات بين المدن في المملكة العربية السعودية. نحن نقدم:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>توصيل عادي:</strong> توصيل خلال 24-48 ساعة بأسعار اقتصادية</li>
              <li><strong>توصيل سريع:</strong> توصيل خلال 12 ساعة لشحناتك العاجلة</li>
              <li><strong>توصيل مستعجل:</strong> توصيل خلال 6 ساعات للطلبات الطارئة</li>
              <li><strong>توصيل VIP:</strong> خدمة توصيل مميزة للطرود القيمة مع عناية خاصة</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              <strong>ملاحظة مهمة:</strong> نحن منصة وسيطة تربط بين المرسلين وشركات الشحن المعتمدة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">3. التسجيل والحساب</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. متطلبات التسجيل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يجب أن تكون بعمر 18 عاماً أو أكثر</li>
                <li>تقديم معلومات دقيقة وكاملة وحديثة</li>
                <li>امتلاك عنوان بريد إلكتروني ورقم جوال صالحين</li>
                <li>الموافقة على سياسة الخصوصية وشروط الاستخدام</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. مسؤولية الحساب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور</li>
                <li>أنت مسؤول عن جميع الأنشطة التي تحدث في حسابك</li>
                <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به</li>
                <li>لا يجوز نقل أو بيع حسابك لآخرين</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">4. الطلبات والشحن</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. تقديم الطلب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>اختر نوع الخدمة والتاريخ والوقت المناسبين</li>
                <li>قدم معلومات دقيقة عن مدينة الاستلام والتسليم</li>
                <li>حدد عنواناً دقيقاً وتفاصيل الوصول للاستلام والتسليم</li>
                <li>وفر معلومات المستلم الكاملة (الاسم، الهاتف)</li>
                <li>حدد الوزن التقريبي ونوع الطرد بدقة</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. الإلغاء والتعديل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يمكن إلغاء الطلب مجاناً قبل استلام المندوب للطرد</li>
                <li>الإلغاء بعد استلام الطرد يخضع لرسوم 50% من قيمة الشحن</li>
                <li>التعديل على العنوان أو المستلم يخضع لرسوم إضافية</li>
                <li>تغيير نوع الخدمة بعد الاستلام غير متاح</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">5. الأسعار والدفع</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>جميع الأسعار المعروضة <strong>شاملة ضريبة القيمة المضافة (15%)</strong></li>
                <li>الدفع حالياً <strong>نقداً فقط</strong> عند الاستلام أو التسليم</li>
                <li>نحتفظ بالحق في تغيير الأسعار في أي وقت</li>
                <li>الأسعار قد تختلف بناءً على الوزن والمسافة ونوع الخدمة</li>
                <li>قد تُطبق رسوم إضافية للشحنات الكبيرة أو المناطق النائية</li>
                <li>رسوم التأمين الإضافي اختيارية وتحسب بشكل منفصل</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">6. المحتويات المحظورة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              يحظر بشكل قاطع شحن أي من المواد التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>المواد القابلة للاشتعال أو الانفجار</li>
              <li>الأسلحة والذخائر</li>
              <li>المخدرات والمواد الممنوعة قانونياً</li>
              <li>المواد الكيميائية الخطرة أو السامة</li>
              <li>الحيوانات الحية أو المنتجات الحيوانية غير المعالجة</li>
              <li>النقود أو الشيكات أو البطاقات البنكية</li>
              <li>المستندات الرسمية أو جوازات السفر</li>
              <li>أي مواد تنتهك القوانين السعودية</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              <strong>نحتفظ بالحق في فحص الطرود والإبلاغ عن المحتويات المشبوهة للجهات المختصة.</strong>
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">7. المسؤولية والتأمين</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. مسؤوليتنا:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>توفير خدمة توصيل آمنة وموثوقة</li>
                <li>التأمين الأساسي على جميع الشحنات حتى 1000 ريال</li>
                <li>تتبع الشحنات على مدار الساعة</li>
                <li>خدمة عملاء متاحة لحل المشكلات</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. حدود المسؤولية:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>مسؤوليتنا محدودة بقيمة التأمين المعلنة</li>
                <li>لا نتحمل مسؤولية التأخير الناتج عن ظروف قاهرة</li>
                <li>لا نتحمل مسؤولية الأضرار الناتجة عن تغليف غير مناسب</li>
                <li>يجب الإبلاغ عن الأضرار خلال 24 ساعة من التسليم</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ج. مسؤولية المرسل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>التأكد من أن المحتويات قانونية وغير محظورة</li>
                <li>تغليف الطرد بشكل مناسب لحمايته أثناء النقل</li>
                <li>تقديم معلومات دقيقة عن الوزن والمحتويات</li>
                <li>تحمل المسؤولية القانونية عن محتويات الطرد</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">8. الاستخدام المقبول</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              يحظر استخدام التطبيق لأي من الأغراض التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>أي نشاط غير قانوني أو احتيالي</li>
              <li>شحن مواد محظورة أو خطرة</li>
              <li>محاولة اختراق أو تعطيل التطبيق</li>
              <li>انتحال شخصية الآخرين</li>
              <li>جمع معلومات المستخدمين الآخرين</li>
              <li>استخدام التطبيق لأغراض تجارية دون اتفاق</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              نحتفظ بالحق في تعليق أو إنهاء حسابك فوراً في حالة انتهاك هذه الشروط.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">9. التتبع والإشعارات</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>سيتم إرسال رقم التتبع عبر الرسائل النصية</li>
                <li>يمكنك تتبع شحنتك من خلال التطبيق</li>
                <li>ستتلقى إشعارات عند كل مرحلة من مراحل التوصيل</li>
                <li>يجب تأكيد الاستلام عبر التوقيع أو الرمز المرسل</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">10. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات والعلامات التجارية والشعارات والتصاميم الموجودة في التطبيق هي ملكية حصرية لـ Souf laite أو مرخصة لنا. لا يجوز نسخها أو توزيعها أو استخدامها تجارياً دون إذن كتابي مسبق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">11. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نلتزم بحماية بياناتك الشخصية ومعلومات شحناتك وفقاً لسياسة الخصوصية الخاصة بنا. باستخدامك للتطبيق، فإنك توافق على جمع واستخدام معلوماتك كما هو موضح في سياسة الخصوصية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">12. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار داخل التطبيق. استمرارك في استخدام التطبيق بعد التعديلات يعني موافقتك على الشروط الجديدة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">13. إنهاء الخدمة</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                يمكنك إنهاء حسابك في أي وقت من خلال:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>الذهاب إلى الإعدادات {'>'} حذف الحساب</li>
                <li>التواصل مع خدمة العملاء</li>
              </ul>
              <p className="leading-relaxed mt-2">
                نحتفظ بالحق في تعليق أو إنهاء حسابك إذا:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>انتهكت هذه الشروط</li>
                <li>قدمت معلومات خاطئة أو مضللة</li>
                <li>أسأت استخدام التطبيق أو الخدمات</li>
                <li>حاولت شحن مواد محظورة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">14. القانون الحاكم وحل النزاعات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط وتفسر وفقاً لقوانين <strong>المملكة العربية السعودية</strong>. أي نزاع ينشأ عن استخدام التطبيق يُحل بالطرق الودية أولاً، وإذا تعذر ذلك، تُحال النزاعات إلى المحاكم المختصة في المملكة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">15. أحكام عامة</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>إذا تبين أن أي بند من هذه الشروط غير قابل للتنفيذ، تبقى البنود الأخرى سارية</li>
              <li>عدم ممارستنا لأي حق لا يعني التنازل عنه</li>
              <li>هذه الشروط تمثل الاتفاق الكامل بيننا وبينك</li>
            </ul>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-5 mt-6">
            <h3 className="text-gray-800 mb-3">📧 للاستفسارات والدعم</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-700">
                <strong>خدمة العملاء:</strong>{' '}
                <a href="mailto:support@souflaite.shop" className="text-purple-600 hover:text-purple-700 underline">
                  support@souflaite.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الاستفسارات القانونية:</strong>{' '}
                <a href="mailto:legal@souflaite.shop" className="text-purple-600 hover:text-purple-700 underline">
                  legal@souflaite.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الهاتف:</strong>{' '}
                <a href="tel:+966555789456" className="text-purple-600 hover:text-purple-700">
                  +966 555 789 456
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الموقع الإلكتروني:</strong>{' '}
                <a href="http://souflaite.shop" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 underline">
                  souflaite.shop
                </a>
              </p>
              <p className="text-gray-700 mt-3">
                <strong>شروط الاستخدام متاحة دائماً على:</strong>{' '}
                <a href="http://souflaite.shop/terms" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 underline">
                  souflaite.shop/terms
                </a>
              </p>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
            <p className="text-sm text-purple-900">
              شكراً لاستخدامك Souf laite 📦🚚<br/>
              نسعى دائماً لتقديم أفضل خدمات التوصيل
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
