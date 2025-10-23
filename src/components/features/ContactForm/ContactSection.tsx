"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  children: React.ReactNode;
}

export default function ContactSection({ children }: ContactSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(
      ref.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      }
    );
  }, []);

  return (
    <section
      ref={ref}
      className="bg-[#0A0F1A] text-white w-full h-[600px] flex items-center justify-center"
    >
      <div className="w-[1129px] h-[448px]">
        {children}
      </div>
    </section>
  );
}
