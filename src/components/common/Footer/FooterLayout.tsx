import React from "react";
type FooterLayoutProps = { children: React.ReactNode };
export default function FooterLayout({ children }: FooterLayoutProps) {
  return (
    <footer
      className="flex justify-center items-center text-white px-0"
      style={{ backgroundColor: "#101828", width: "100%", minHeight: 600, height: 600 }}
    >
      <div
        className="flex flex-col justify-between items-center"
        style={{ width: 1440, height: 600, maxWidth: "100%" }}
      >
        {children}
      </div>
    </footer>
  );
}
