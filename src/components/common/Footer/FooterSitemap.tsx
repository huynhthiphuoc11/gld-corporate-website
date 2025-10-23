export default function FooterSitemap() {
  return (
    <nav className="pt-6">
      <ul className="flex flex-wrap gap-6 text-sm text-gray-400">
        <li><a href="/about" className="hover:text-white">会社概要</a></li>
        <li><a href="/services" className="hover:text-white">サービス</a></li>
        <li><a href="/works" className="hover:text-white">実績</a></li>
        <li><a href="/news" className="hover:text-white">ニュース</a></li>
        <li><a href="/contact" className="hover:text-white">お問い合わせ</a></li>
        <li><a href="/legal/terms" className="hover:text-white">利用規約</a></li>
        <li><a href="/legal/privacy" className="hover:text-white">プライバシー</a></li>
      </ul>
    </nav>
  );
}

