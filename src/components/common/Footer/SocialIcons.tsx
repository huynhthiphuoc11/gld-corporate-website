import { Twitter, Facebook, Instagram } from "lucide-react";

export default function SocialIcons() {
  return (
    <div className="flex gap-4 pt-6">
      <a
        href="https://twitter.com/gldlab"
        target="_blank"
        rel="noopener"
        aria-label="Twitter"
        className="flex items-center justify-center w-10 h-10 rounded-full bg-[#232B3A] hover:bg-[#2d3647] transition"
      >
        <Twitter className="w-6 h-6 text-white" />
      </a>
      <a
        href="https://facebook.com/gldlab"
        target="_blank"
        rel="noopener"
        aria-label="Facebook"
        className="flex items-center justify-center w-10 h-10 rounded-full bg-[#232B3A] hover:bg-[#2d3647] transition"
      >
        <Facebook className="w-6 h-6 text-white" />
      </a>
      <a
        href="https://instagram.com/gldlab"
        target="_blank"
        rel="noopener"
        aria-label="Instagram"
        className="flex items-center justify-center w-10 h-10 rounded-full bg-[#232B3A] hover:bg-[#2d3647] transition"
      >
        <Instagram className="w-6 h-6 text-white" />
      </a>
    </div>
  );
}

