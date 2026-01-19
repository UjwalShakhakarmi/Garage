"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Phone } from "lucide-react";

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial setup - hide elements
      gsap.set(
        [titleRef.current, subtitleRef.current, navRef.current, ctaRef.current],
        {
          opacity: 0,
          y: 50,
        },
      );

      // Animation timeline
      const tl = gsap.timeline();

      // Animate navigation first
      tl.to(navRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      })
        // Then animate main title
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          },
          "-=0.4",
        )
        // Then subtitle
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.6",
        )
        // Finally CTA button
        .to(
          ctaRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.4",
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={heroRef}
      className="min-h-screen bg-[var(--bg-primary)] relative overflow-hidden "
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/heroImage.jpg)",
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-[var(--bg-primary)]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen pt-[14rem]">
        {/* Hero Section */}
        <main className="flex-1 flex flex-col justify-center px-6 lg:px-12 pb-20">
          {/* Main Title */}
          <div className="max-w-4xl">
            <h1
              ref={titleRef}
              className="text-6xl anton-regular font-light md:text-8xl lg:text-9xl text-[var(--text-primary)] leading-none tracking-tight mb-8"
            >
              <span className="block specialtext ">MULTI BRAND</span>
              <span className="block">BIKE SERVICE</span>
            </h1>

            {/* Service Categories */}
            <div
              ref={subtitleRef}
              className="flex flex-wrap items-center gap-4 lg:gap-8 text-[var(--text-primary)]/90 text-sm lg:text-base font-medium"
            >
              <div className="flex items-center gap-2">
                <span>EXTERIOR</span>
                <span className="text-[var(--primary)]">/</span>
              </div>
              <div className="flex items-center gap-2 font-light">
                <span>PERIODIC SERVICE</span>
                <span className="text-[var(--primary)]">/</span>
              </div>
              <div>
                <span>INTERIOR</span>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div ref={ctaRef} className="mt-16 lg:mt-20">
            <button
              type="button"
              className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-[var(--button-text-primary)] font-normal px-8 py-4 rounded-full text-lg flex items-center gap-3 shadow-2xl hover:shadow-[color:var(--primary)/0.2] transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              Schedule A Pickup
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
