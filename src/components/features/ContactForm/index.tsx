"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function ContactForm() {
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
    <div className="bg-[#1A1F2E] rounded-lg p-8 h-full flex flex-col">
      <h3 className="text-2xl font-bold mb-8">お問い合わせフォーム</h3>

      <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
        {/* Name */}
        <div>
          <label className="block text-white mb-2">
            お名前 <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="山田 太郎"
            className="w-full px-4 py-3 bg-[#2A2F3E] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-600"
          />
        </div>

        {/* Company */}
        <div>
          <label className="block text-white mb-2">会社名</label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="株式会社"
            className="w-full px-4 py-3 bg-[#2A2F3E] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-600"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-white mb-2">
            メールアドレス<span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="example@company.com"
            className="w-full px-4 py-3 bg-[#2A2F3E] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-600"
          />
        </div>

        {/* Message */}
        <div className="flex-1">
          <label className="block text-white mb-2">
            お問い合わせ内容<span className="text-red-400">*</span>
          </label>
          <textarea
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="プロジェクトの詳細、ご要望などをお聞かせください"
            rows={6}
            className="w-full px-4 py-3 bg-[#2A2F3E] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-600 resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          送信する
          <ArrowRight className="ml-2 h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
