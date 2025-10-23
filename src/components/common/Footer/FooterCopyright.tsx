export default function FooterCopyright() {
  const year = new Date().getFullYear();
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-700/40 pt-6 mt-8">
      <div className="text-sm text-gray-300 flex gap-6">
        <a href="/legal/privacy" className="hover:underline underline-offset-4">プライバシーポリシー</a>
        <a href="/legal/specified-commercial-transactions" className="hover:underline underline-offset-4">特定商取引法に基づく表示</a>
      </div>
      <p className="text-xs text-gray-400">© {year} GLD-LAB. CORPORATION.</p>
    </div>
  );
}

