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
      className="w-64 bg-[var(--bg-zinc-900)] p-8 border-r border-[var(--border-zinc-700)] min-h-screen"
    >
      <div className="mb-12">
        <h2 className="text-2xl font-light text-[var(--text-primary)] mb-2">
          Choose Your
        </h2>
        <h2 className="text-2xl font-light text-[var(--text-primary)] mb-6">
          Perfect Plan
        </h2>
        <p className="text-[var(--text-secondary)]">🚲</p>
      </div>

      <nav className="space-y-6">
        {menuItems.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className={`block text-lg font-medium transition-colors ${
              item.active
                ? "text-[var(--text-primary)] border-b-2 border-[var(--primary)] pb-2"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="mt-12 pt-8 border-t border-[var(--border-zinc-700)]">
        <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-4">
          Overview
        </h3>
        <div className="space-y-4 text-sm text-[var(--text-secondary)]">
          <p>
            <span className="font-medium text-[var(--text-primary)]">
              Validity
            </span>
          </p>
          <p>
            <span className="font-medium text-[var(--text-primary)]">
              Number of Service Per Year
            </span>
          </p>
          <p>
            <span className="font-medium text-[var(--text-primary)]">
              Accidental Towing
            </span>
          </p>
          <p>
            <span className="font-medium text-[var(--text-primary)]">
              Flat Tyre (Tube)
            </span>
          </p>
          <p>
            <span className="font-medium text-[var(--text-primary)]">
              Flat Tyre (Tubeless)
            </span>
          </p>
        </div>
      </div>
    </aside>
  );
}
