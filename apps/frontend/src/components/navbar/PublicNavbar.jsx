"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

function PublicNavbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "/services" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Research", href: "/research" },
    { label: "About", href: "/about" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gray-900/80 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Logo dark className="transition-all duration-300 cursor-pointer" />
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <motion.button
                  key={link.label}
                  onClick={() => router.push(link.href)}
                  className={cn(
                    `text-white hover:text-primary-300 text-sm font-medium transition-colors`,
                    isActive ? "text-primary-400" : "",
                  )}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.label}
                </motion.button>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <Show when="signed-out">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:text-white hover:bg-white/10 text-xs sm:text-sm"
                onClick={() => router.push("/auth/register/doctor")}
              >
                Join as Doctor
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:text-white hover:bg-white/10"
                onClick={() => router.push("/auth/login")}
              >
                Sign In
              </Button>
              <Button
                size="sm"
                className="bg-primary hover:bg-primary-600 text-white"
                onClick={() => router.push("/auth/register")}
              >
                Sign Up
              </Button>
            </Show>
            <Show when="signed-in">
              <Button
                size="sm"
                className="bg-primary hover:bg-primary-600 text-white"
                onClick={() => router.push("/auth/redirect")}
              >
                Dashboard
              </Button>
              <UserButton afterSignOutUrl="/auth/login" />
            </Show>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

export default PublicNavbar;
