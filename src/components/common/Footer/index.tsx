"use client";



import FooterLayout from "./FooterLayout";
import FooterCopyright from "./FooterCopyright";
import FooterSitemap from "./FooterSitemap";
import SocialIcons from "./SocialIcons";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <FooterLayout>
      <div
        className="flex flex-col items-center justify-center w-full h-full"
        style={{ width: "100%", height: "100%" }}
      >
        <div
          className="flex flex-row items-start justify-center w-full h-full gap-12"
          style={{ width: 1126, height: 448, maxWidth: "100%" }}
        >
          {/* LEFT */}
          <div
            className="flex flex-col justify-start bg-transparent h-full text-left"
            style={{ width: 666, height: 448, padding: "32px 36px 24px 0px" }}
          >
            <h2 className="text-3xl font-semibold tracking-wide mb-2">お気軽にお問い合わせください</h2>
            <div className="text-gray-400 text-base mb-2">Get in Touch</div>
            <p className="text-gray-300 text-sm leading-relaxed mb-8 max-w-[90%]">
              プロジェクトのご相談、お見積もり、採用に関するお問い合わせなど、どのようなことでもお気軽にご連絡ください。
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-4">
                <div className="bg-blue-600 p-3 rounded-lg flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold">メール</p>
                  <p className="text-sm text-gray-300">info@gld-lab.co.jp</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-blue-600 p-3 rounded-lg flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold">電話</p>
                  <p className="text-sm text-gray-300">03-1234-5678</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-blue-600 p-3 rounded-lg flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold">所在地</p>
                  <p className="text-sm text-gray-300">〒689-1112  <br />鳥取県鳥取市若葉台南1丁目5番地5</p>
                </div>
              </li>
            </ul>
            <div className="flex flex-col gap-3">
              <FooterSitemap />
              <SocialIcons />
            </div>
          </div>
          {/* RIGHT */}
          <div
            className="rounded-2xl flex flex-col justify-between shadow-lg h-full self-center flex-shrink-0 px-0"
            style={{
              backgroundColor: "#1E2939",
              width: 460,
              height: 448,
              padding: "40px 36px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
            }}
          >
            <h3 className="text-xl font-semibold mb-4">お問い合わせフォーム</h3>
            <form className="space-y-4 text-sm flex-1 flex flex-col justify-between">
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block mb-1 text-gray-400">お名前 *</label>
                  <input type="text" className="w-full bg-[#273244] border border-gray-600 rounded-md px-3 py-2 text-white text-sm" placeholder="山田 太郎" />
                </div>
                <div className="flex-1">
                  <label className="block mb-1 text-gray-400">会社名</label>
                  <input type="text" className="w-full bg-[#273244] border border-gray-600 rounded-md px-3 py-2 text-white text-sm" placeholder="株式会社〇〇" />
                </div>
              </div>
              <div>
                <label className="block mb-1 text-gray-400">メールアドレス *</label>
                <input type="email" className="w-full bg-[#273244] border border-gray-600 rounded-md px-3 py-2 text-white text-sm" placeholder="example@company.com" />
              </div>
              <div>
                <label className="block mb-1 text-gray-400">お問い合わせ内容 *</label>
                <textarea rows={3} className="w-full bg-[#273244] border border-gray-600 rounded-md px-3 py-2 text-white text-sm resize-none" placeholder="プロジェクトの詳細、ご要望などをお聞かせください" />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md mt-3 text-sm transition">送信する →</button>
            </form>
          </div>
        </div>
        <FooterCopyright />
      </div>
    </FooterLayout>
  );
}


