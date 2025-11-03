"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Sidebar() {
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sidebarRef.current, {
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sidebarRef);

    return () => ctx.revert();
  }, []);

  const menuItems = [
    { label: "Bike Plans", href: "#", active: true },
    { label: "Other Plans", href: "#" },
  ];

  return (
    <aside
      ref={sidebarRef}
      className="w-64 bg-gray-50 p-8 border-r border-gray-200 min-h-screen"
    >
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your</h2>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Perfect Plan</h2>
        <p className="text-gray-600">🚲</p>
      </div>

      <nav className="space-y-6">
        {menuItems.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className={`block text-lg font-medium transition-colors ${
              item.active
                ? "text-gray-900 border-b-2 border-yellow-400 pb-2"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-600 mb-4">Overview</h3>
        <div className="space-y-4 text-sm text-gray-600">
          <p>
            <span className="font-medium text-gray-900">Validity</span>
          </p>
          <p>
            <span className="font-medium text-gray-900">
              Number of Service Per Year
            </span>
          </p>
          <p>
            <span className="font-medium text-gray-900">Accidental Towing</span>
          </p>
          <p>
            <span className="font-medium text-gray-900">Flat Tyre (Tube)</span>
          </p>
          <p>
            <span className="font-medium text-gray-900">
              Flat Tyre (Tubeless)
            </span>
          </p>
        </div>
      </div>
    </aside>
  );
}
