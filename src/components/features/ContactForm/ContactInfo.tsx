import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export default function ContactInfo() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-8">
        <h2 className="text-4xl font-bold mb-2">お気軽にお問い合わせください</h2>
        <p className="text-white/70 text-lg">Get in Touch</p>
      </div>

      <p className="text-white/80 leading-relaxed mb-8">
        株式会社GLD-LAB.では、これからの時代のニーズに合わせたサービスをお客様にご提供いたします。
      </p>

      <div className="space-y-6 mb-8">
        {/* Web Contact */}
        <section>
          <h3 className="text-lg font-semibold mb-2">Webでのお問い合わせ</h3>
          <p className="text-sm text-white/80 mb-4">
            メールでのお問い合わせをご希望の方は、下記ボタンよりお進みください。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            お問い合わせ
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>

        {/* Document Request */}
        <section>
          <h3 className="text-lg font-semibold mb-2">会社案内のご請求</h3>
          <p className="text-sm text-white/80 mb-4">
            フォームより資料請求いただきますと、無料で資料（PDF）をお送りさせていただきます。
          </p>
          <Link
            href="/contact/request"
            className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            資料のご請求
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>

        {/* Phone Contact */}
        <section>
          <h3 className="text-lg font-semibold mb-2">お電話でのお問い合わせ</h3>
          <p className="text-sm text-white/80 mb-1">
            お電話でのお問い合わせも受け付けております。お気軽にご連絡ください。
          </p>
          <p className="text-sm font-medium">TEL：0857-50-1822　FAX：0857-50-1823</p>
        </section>
      </div>

      {/* Addresses */}
      <div className="space-y-4 mt-auto">
        <div>
          <h3 className="text-lg font-semibold mb-2">株式会社GLD-LAB.</h3>
          <p className="text-sm text-white">
            〒689-1112<br />
            鳥取県鳥取市若葉台南1丁目5番地5
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">株式会社タカショー</h3>
          <p className="text-sm text-white">
            〒642-0017<br />
            和歌山県海南市南赤坂20-1
          </p>
        </div>
      </div>

      {/* Legal Links */}
      <nav className="pt-4 border-t border-gray-700/50 mt-6">
        <ul className="space-y-2 text-sm text-gray-300">
          <li>
            <Link href="/privacy" className="hover:underline underline-offset-4">
              プライバシーポリシー
            </Link>
          </li>
          <li>
            <Link
              href="/specified-commercial-transactions"
              className="hover:underline underline-offset-4"
            >
              特定商取引法に基づく表示
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
