"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function LocateUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const shopRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation with stagger effect
      gsap.fromTo(
        titleRef.current?.children || [],
        {
          y: 100,
          opacity: 0,
          scale: 0.8,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Content animation
      gsap.fromTo(
        contentRef.current,
        {
          y: 80,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Map and shop images animation
      gsap.fromTo(
        [mapRef.current, shopRef.current],
        {
          y: 100,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: mapRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Floating animation for location icons
      iconsRef.current.forEach((icon, index) => {
        if (icon) {
          gsap.to(icon, {
            duration: 2 + index * 0.5,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut",
            delay: index * 0.3,
          });
        }
      });

      // Hover animations for interactive elements
      const phoneButtons =
        sectionRef.current?.querySelectorAll(".phone-button");
      phoneButtons?.forEach((button) => {
        const element = button as HTMLElement;
        element.addEventListener("mouseenter", () => {
          gsap.to(element, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
          });
        });
        element.addEventListener("mouseleave", () => {
          gsap.to(element, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });

      // Map button hover animation
      const mapButton = sectionRef.current?.querySelector(".map-button");
      if (mapButton) {
        const element = mapButton as HTMLElement;
        element.addEventListener("mouseenter", () => {
          gsap.to(element, {
            scale: 1.02,
            y: -2,
            duration: 0.3,
            ease: "power2.out",
          });
        });
        element.addEventListener("mouseleave", () => {
          gsap.to(element, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToIconsRef = (el: HTMLDivElement | null) => {
    if (el && !iconsRef.current.includes(el)) {
      iconsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-[#F4D03F] overflow-hidden py-16 px-4 md:px-8"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-black rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border-2 border-black rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-black rotate-45"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Title Section */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-8 mb-8">
            <div
              ref={addToIconsRef}
              className="w-16 h-16 border-2 border-black rounded-lg flex items-center justify-center"
            >
              <MapPin className="w-8 h-8 text-black" />
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-black tracking-tight">
              LOCATE US
            </h1>
            <div
              ref={addToIconsRef}
              className="w-16 h-16 border-2 border-black rounded-full flex items-center justify-center"
            >
              <MapPin className="w-8 h-8 text-black" />
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div
          ref={contentRef}
          className="grid lg:grid-cols-2 gap-16 items-start"
        >
          {/* Business Information */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 flex items-center justify-center mt-1">
                <MapPin className="w-6 h-6 text-black" />
              </div>
              <div>
                <h2 className="text-3xl font-light text-black mb-4">
                  Motor & Mechanix
                </h2>
                <p className="text-lg text-black leading-relaxed">
                  Plot no A110, Khasra 120, Near Kajaria Tiles Showroom,
                  <br />
                  Next to 14th Avenue Gaur City-2, Noida Extension.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:08383838300"
                className="phone-button flex items-center gap-3 bg-black text-[#F4D03F] px-6 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <Phone className="w-5 h-5" />
                083838 38300
              </a>
              <a
                href="https://wa.me/08383838300"
                target="_blank"
                rel="noopener noreferrer"
                className="phone-button flex items-center gap-3 bg-green-600 text-white px-6 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                083838 38300
              </a>
            </div>
          </div>

          {/* Images Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Google Maps */}
            <div ref={mapRef} className="relative">
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                <div className="relative h-80">
                  <Image
                    src="/google-maps-showing-motor-mechanix-location-with-p.jpg"
                    alt="Google Maps location"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <button className="map-button w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors cursor-pointer">
                      <MapPin className="w-5 h-5" />
                      View On Google Maps
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Shop Photo */}
            <div ref={shopRef} className="relative">
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                <div className="relative h-80">
                  <Image
                    src="/motor-mechanix-car-repair-shop-exterior-with-yello.jpg"
                    alt="Motor & Mechanix Shop"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-black/80 text-[#F4D03F] px-3 py-1 rounded-full text-sm font-semibold">
                    MOTOR & MECHANIX
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
