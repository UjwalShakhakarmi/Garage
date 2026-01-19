"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in background image
      gsap.from(imageRef.current, {
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      });

      // Animate heading
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2,
      });

      // Animate text
      gsap.from(textRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.4,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-full overflow-hidden min-h-screen bg-[var(--bg-primary)]"
    >
      {/* Background Image with Overlay */}
      <div
        ref={imageRef}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://unsplash.it/800/450?image=1080")',
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-8 md:px-16 py-20 md:py-32 max-w-3xl">
        <div ref={headingRef}>
          <h2 className="text-5xl md:text-7xl font-light text-[var(--text-primary)] mb-8 leading-tight">
            Glimpse of <br /> Our Story
          </h2>
        </div>

        <div
          ref={textRef}
          className="text-[var(--text-secondary)] text-lg leading-relaxed"
        >
          <p>
            In 2015, ReadyAssist was ideated as an accidental emergency
            assistance company by our founder, Vimal Singh SV, after losing a
            close friend to an accident. ReadyAssist is a family of 500+ members
            headquartered in a state- of-the-art facility in Bangalore,
            efficiently monitoring our pan-India service network through
            cutting-edge Autotech solutions. Today, we proudly rank among
            India's top-rated automotive service solution companies specializing
            in 24/7 emergency assistance and EV repairs.
          </p>
        </div>

        {/* Yellow accent text */}
        <div className="mt-12">
          <p className="text-[var(--primary)] font-semibold tracking-widest text-sm">
            SIT AND RELAX
          </p>
        </div>
      </div>
    </div>
  );
}
