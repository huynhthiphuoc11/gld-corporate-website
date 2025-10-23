"use client";

import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import FooterLayout from "./FooterLayout";
import FooterSitemap from "./FooterSitemap";
import SocialIcons from "./SocialIcons";
import FooterCopyright from "./FooterCopyright";

export default function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <>
      {/* Added inline vertical padding only to the main content block */}
      <div
        className="flex flex-col md:flex-row justify-between gap-12 items-start"
        style={{ paddingTop: "60px", paddingBottom: "60px" }}
      >
        {/* LEFT COLUMN */}
        <div className="flex-1 max-w-[600px] space-y-5">
          <h2 className="text-2xl font-semibold tracking-wide">
            お気軽にお問い合わせください
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            プロジェクトのご相談、お見積もり、採用に関するお問い合わせなど、
            どのようなことでもお気軽にご連絡ください。
          </p>

          <ul className="space-y-4 pt-4">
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
                <p className="text-sm text-gray-300">0857-50-1822</p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="bg-blue-600 p-3 rounded-lg flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold">所在地</p>
                <p className="text-sm text-gray-300">
                  〒689-1112 <br />
                  鳥取県鳥取市若葉台南1丁目5番地5
                </p>
              </div>
            </li>
          </ul>

          {/* Sitemap & Social Icons */}
          <div className="pt-4">
            <FooterSitemap />
            <SocialIcons />
          </div>
        </div>

        {/* RIGHT COLUMN (Form box - 460×448, màu #1E2939) */}
        <div
          className="rounded-2xl p-6 flex flex-col justify-between shadow-lg w-full md:w-[500px] md:h-[500px]"
          style={{
            backgroundColor: "#1E2939",
            boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
          }}
        >
          <h3 className="text-lg font-semibold mb-4">お問い合わせフォーム</h3>

          <form onSubmit={handleSubmit} className="space-y-3 text-sm flex-1 flex flex-col justify-between">
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="block mb-1 text-gray-400">お名前 *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#273244] border border-gray-600 rounded-md px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-600"
                  placeholder="山田 太郎"
                />
              </div>
              <div className="flex-1">
                <label className="block mb-1 text-gray-400">会社名</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-[#273244] border border-gray-600 rounded-md px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-600"
                  placeholder="株式会社〇〇"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-gray-400">メールアドレス *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#273244] border border-gray-600 rounded-md px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-600"
                placeholder="example@company.com"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-400">お問い合わせ内容 *</label>
              <textarea
                rows={3}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[#273244] border border-gray-600 rounded-md px-3 py-2 text-white text-sm resize-none focus:outline-none focus:border-blue-600"
                placeholder="プロジェクトの詳細、ご要望などをお聞かせください"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md mt-3 text-sm transition"
            >
              送信する →
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <FooterCopyright />
    </>
  );
}