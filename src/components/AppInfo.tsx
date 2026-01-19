"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function AppDownloadSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const qrRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Phone animation - slide in from left
      gsap.from(phoneRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Heading animation - fade in and slide up
      gsap.from(headingRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Description animation
      gsap.from(descRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Buttons animation - stagger effect
      gsap.from(buttonsRef.current?.children || [], {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // QR code animation - scale in
      gsap.from(qrRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        delay: 0.8,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[var(--primary)] py-10 text-black px-6 lg:px-12 "
    >
      <div className="grid items-center gap-12 lg:grid-cols-4 lg:gap-20">
        {/* Phone Mockup */}
        <div ref={phoneRef} className="flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[320px]">
            <Image
              src="/car-maintenance.png"
              alt="ReadyAssist SuperApp on iPhone"
              width={320}
              height={850}
              className="h-auto w-full drop-shadow-2xl"
              priority
            />
          </div>
        </div>

        {/* Content */}
        <div ref={contentRef} className="space-y-8 col-span-3">
          <h2
            ref={headingRef}
            className="text-balance text-3xl font-light leading-tight text-foreground md:text-4xl lg:text-5xl"
          >
            Download ReadyAssist SuperApp
          </h2>

          <p
            ref={descRef}
            className="text-pretty text-md leading-relaxed text-foreground/80 md:text-md"
          >
            Stay just a click away from hassle-free vehicle services. Easily
            book and track your service requests online with our all-in-one app,
            designed to meet all your automotive needs efficiently. Experience
            seamless assistance whenever you need it and enjoy a smooth,
            stress-free journey every time!
          </p>

          {/* Download Buttons */}
          <div ref={buttonsRef} className="flex flex-wrap gap-4">
            <a
              href="#"
              className="transition-transform hover:scale-105 active:scale-95"
            >
              <Image
                src="/google-play-store-button-black.jpg"
                alt="Get it on Google Play"
                width={180}
                height={60}
                className="h-[60px] w-auto"
              />
            </a>
            <a
              href="#"
              className="transition-transform hover:scale-105 active:scale-95"
            >
              <Image
                src="/app-store-download-button-black.jpg"
                alt="Download on the App Store"
                width={180}
                height={60}
                className="h-[60px] w-auto"
              />
            </a>
          </div>

          {/* QR Code Section */}
          <div ref={qrRef} className="flex items-start gap-6">
            <div className="flex-shrink-0">
              <Image
                src="/qr-code-with-yellow-center-icon.jpg"
                alt="QR Code to download app"
                width={120}
                height={120}
                className="h-[120px] w-[120px] rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-light text-foreground">
                SCAN QR CODE <span className="font-normal">TO DOWNLOAD</span>
              </p>
              <p className="text-sm text-foreground/70">
                Download the ReadyAssist SuperApp & get
              </p>
              <p className="text-sm font-semibold text-foreground">
                up to 10% off on all Services
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
