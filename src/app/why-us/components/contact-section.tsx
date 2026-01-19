"use client";

import type React from "react";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in background image
      gsap.from(sectionRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });

      // Animate content
      gsap.from(contentRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
      });

      // Animate form elements
      gsap.from(".contact-form-element", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.4,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Phone number submitted:", phoneNumber);
    setPhoneNumber("");
  };

  return (
    <div
      ref={sectionRef}
      className="relative w-full h-96 bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url('/heroImage.jpg')`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[var(--bg-primary)]/50" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-light text-[var(--text-primary)] mb-4">
          Connect with our sales <br /> support team
        </h2>

        <p className="text-[var(--text-secondary)] mb-2">
          For any queries please give a missed call to{" "}
          <a
            href="tel:8197852852"
            className="text-[var(--secondary)] hover:text-[var(--secondary-light)] font-semibold"
          >
            8197.852.852
          </a>
        </p>

        <p className="text-[var(--text-secondary)] mb-8 max-w-2xl">
          Please share your mobile number, and we'll contact you to help you
          choose the ideal RSA plan that suits your requirements.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="contact-form-element flex gap-2 w-full max-w-md"
        >
          <input
            type="tel"
            placeholder="Mobile Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg bg-[var(--bg-zinc-900)] text-[var(--text-primary)] placeholder-[var(--text-muted)] border border-[var(--border-zinc-700)] focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 bg-[var(--secondary)] hover:bg-[var(--secondary-hover)] text-[var(--button-text-secondary)] rounded-lg font-semibold transition-colors flex items-center justify-center"
          >
            →
          </button>
        </form>
      </div>
    </div>
  );
}
