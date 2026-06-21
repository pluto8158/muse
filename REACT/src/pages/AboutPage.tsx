const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-xl md:text-2xl font-medium text-[#1C1917] mb-6">关于 MUSE</h1>

        <div className="space-y-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-sm font-medium text-[#1C1917] mb-4">我们的使命</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              MUSE 是一个数字化艺术画廊平台，致力于连接全球艺术家与艺术爱好者。我们相信艺术是人类文明的瑰宝，应该被更多人欣赏和收藏。通过数字化技术，我们打破了传统画廊的地域限制，让每一件优秀的艺术品都能触手可及。
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-sm font-medium text-[#1C1917] mb-4">我们的愿景</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              我们的愿景是成为全球最大的数字艺术平台，为艺术家提供展示和销售作品的舞台，为收藏家提供发现和购买优秀艺术品的便捷渠道。我们致力于推动艺术行业的数字化转型，让艺术真正融入人们的生活。
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-sm font-medium text-[#1C1917] mb-4">核心价值观</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <span className="material-symbols-outlined text-3xl text-[#8F4C30] mb-2">art_track</span>
                <h3 className="text-sm font-medium text-[#1C1917] mb-1">艺术至上</h3>
                <p className="text-xs text-gray-500">我们尊重每一件艺术品的独特价值</p>
              </div>
              <div className="text-center">
                <span className="material-symbols-outlined text-3xl text-[#8F4C30] mb-2">handshake</span>
                <h3 className="text-sm font-medium text-[#1C1917] mb-1">诚信为本</h3>
                <p className="text-xs text-gray-500">我们承诺提供真实可信的交易环境</p>
              </div>
              <div className="text-center">
                <span className="material-symbols-outlined text-3xl text-[#8F4C30] mb-2">globe</span>
                <h3 className="text-sm font-medium text-[#1C1917] mb-1">全球连接</h3>
                <p className="text-xs text-gray-500">我们连接世界各地的艺术家与收藏家</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-sm font-medium text-[#1C1917] mb-4">联系我们</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#8F4C30]">mail</span>
                <span className="text-sm text-gray-600">contact@muse-gallery.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#8F4C30]">phone</span>
                <span className="text-sm text-gray-600">+86 400-123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#8F4C30]">location_on</span>
                <span className="text-sm text-gray-600">北京市朝阳区艺术中心大厦</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
