interface BlogPageProps {
  onBack: () => void;
  onArticle: (articleId: string) => void;
}

export function BlogPage({ onBack, onArticle }: BlogPageProps) {
  const articles = [
    {
      id: 'react-native-logistics',
      title: 'بناء تطبيقات اللوجستيات باستخدام React Native: دليل شامل',
      excerpt: 'تعرف على كيفية بناء تطبيقات توصيل احترافية باستخدام React Native مع أمثلة عملية من تجربة Hoska Dev في تطوير Souf Laite...',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
      category: 'تطوير التطبيقات',
      date: '15 يناير 2024',
      readTime: '15 دقيقة',
      author: 'فريق Hoska Dev'
    },
    {
      id: 'modern-web-development',
      title: 'تطوير الويب الحديث: من التصميم إلى النشر مع Hoska Dev',
      excerpt: 'استكشف أحدث تقنيات تطوير الويب والممارسات المثلى التي نستخدمها في Hoska Dev لبناء منصات ويب عالية الأداء...',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop',
      category: 'تطوير الويب',
      date: '10 يناير 2024',
      readTime: '12 دقيقة',
      author: 'فريق Hoska Dev'
    },
    {
      id: 'api-design-best-practices',
      title: 'تصميم APIs موثوقة وقابلة للتطوير: دروس من مشاريع Hoska Dev',
      excerpt: 'دليل شامل لتصميم وبناء واجهات برمجية قوية وآمنة مع أمثلة حقيقية من مشاريع Hoska Dev في قطاع التوصيل والخدمات اللوجستية...',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
      category: 'هندسة البرمجيات',
      date: '5 يناير 2024',
      readTime: '18 دقيقة',
      author: 'فريق Hoska Dev'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white" dir="rtl">
      {/* Header */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium transition-colors"
            >
              <span>→</span>
              <span>العودة للرئيسية</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl font-bold">S</span>
              </div>
              <h1 className="text-xl font-bold text-gray-800">مدونة Souf Laite</h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-purple-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            مدونة التقنية والبرمجة
          </h1>
          <p className="text-xl text-purple-100 mb-6">
            مقالات تقنية متخصصة من فريق خبراء Hoska Dev
          </p>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-2xl">💻</span>
              <span>تطوير التطبيقات</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌐</span>
              <span>تطوير الويب</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🚀</span>
              <span>أفضل الممارسات</span>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border-2 border-gray-100 cursor-pointer group"
                onClick={() => onArticle(article.id)}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                    {article.category}
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <span>📅</span>
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <span>⏱️</span>
                      {article.readTime}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 font-medium">{article.author}</span>
                    <span className="text-purple-600 font-bold group-hover:translate-x-1 transition-transform">
                      اقرأ المزيد ←
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Hoska Dev Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            من نحن؟
          </h2>
          <p className="text-xl text-gray-300 mb-6 leading-relaxed">
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 font-bold"
            >
              Hoska Dev
            </a>
            {' '}هي شركة تطوير برمجيات رائدة في المملكة العربية السعودية، متخصصة في بناء حلول تقنية مبتكرة 
            للشركات والمؤسسات. نفتخر بتطوير تطبيق Souf Laite وعشرات المشاريع الناجحة الأخرى.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all"
            >
              زيارة موقعنا 🌐
            </a>
            <a
              href="https://hoskadev.com/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-bold border-2 border-white/30 transition-all"
            >
              أعمالنا السابقة 💼
            </a>
          </div>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <a
              href="https://twitter.com/hoskadev"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center transition-all"
            >
              <span className="text-xl">𝕏</span>
            </a>
            <a
              href="https://linkedin.com/company/hoskadev"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center transition-all"
            >
              <span className="text-xl">💼</span>
            </a>
            <a
              href="https://github.com/hoskadev"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center transition-all"
            >
              <span className="text-xl">💻</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-2">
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
      </footer>
    </div>
  );
}
