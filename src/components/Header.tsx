"use client";
import { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { useWindowScroll } from "react-use";
import { ThemeToggle } from "@/components/custom/ThemeToggle";

export default function Header() {
  const navRef = useRef<HTMLElement>(null);
  const { y: currentScrollY } = useWindowScroll();
  const [isNavVisible, setIsNavVisible] = useState<boolean>(true);
  const [lastScrollY, setLastScrollY] = useState<number>(0);
  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true);
      navRef.current?.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false);
      navRef.current?.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      setIsNavVisible(true);
      navRef.current?.classList.add("floating-nav");
    }
    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);
  return (
    <header
      className="fixed top-0 left-0 w-full z-50 bg-transparent transition-all duration-700"
      ref={navRef}
    >
      <div className=" flex items-center justify-between p-4 lg:px-12 ">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="text-white">
            <h1 className="text-xl lg:text-2xl font-light tracking-wider">
              MOTOR
            </h1>
            <p className="text-sm lg:text-base font-light tracking-widest">
              & MECHANIX
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-white/90 text-md font-normal">
          <a href="/service" className=" transition-colors">
            SERVICES
          </a>
          <a href="/products" className=" transition-colors">
            PRODUCTS
          </a>
          <a href="/packages" className=" transition-colors">
            PACKAGES
          </a>
          <a href="/why-us" className=" transition-colors">
            WHY US
          </a>
          <a href="/contact" className=" transition-colors">
            CONTACT US
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <ThemeToggle className="text-[var(--text-primary)] hover:text-[var(--primary)]" />

          {/* CTA Button */}
          <button
            type="button"
            aria-label="Schedule a pickup"
            className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black font-normal px-6 py-2 rounded-full flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden lg:inline">Schedule A Pickup</span>
            <span className="lg:hidden">Call</span>
          </button>
        </div>
      </div>
    </header>
  );
}
