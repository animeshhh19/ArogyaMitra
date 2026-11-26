"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/site.config";

const Logo = ({ dark = false, className, ...props }) => {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push("/")}
      className={`inline-flex items-center gap-2.5 cursor-pointer select-none group transition-opacity hover:opacity-90 ${className || ""}`}
      {...props}
    >
      <div className="relative h-9 w-9 flex-shrink-0">
        <Image
          src="/assets/logo-icon.png"
          alt={siteConfig.name}
          fill
          sizes="36px"
          className="object-contain"
          priority
        />
      </div>
      <span
        className={`text-xl font-bold tracking-tight font-sans transition-colors ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        Arogya<span className="text-sky-500">Mitra</span>
      </span>
    </div>
  );
};

export default Logo;
