"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const headline = headlineRef.current;
    const button = buttonRef.current;
    const social = socialRef.current;
    const nav = navRef.current;
    const contact = contactRef.current;
    const logo = logoRef.current;

    if (!footer || !headline || !button || !social || !nav || !contact || !logo)
      return;

    // Create timeline for footer animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footer,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    });

    // Animate headline with typewriter effect
    tl.fromTo(
      headline,
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      }
    );

    // Animate button with scale and glow effect
    tl.fromTo(
      button,
      {
        opacity: 0,
        scale: 0.8,
        y: 30,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      "-=0.4"
    );

    // Animate social icons with stagger
    tl.fromTo(
      social.children,
      {
        opacity: 0,
        y: 20,
        scale: 0.8,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.4,
        stagger: 0.1,
        ease: "power2.out",
      },
      "-=0.3"
    );

    // Animate navigation menu
    tl.fromTo(
      nav.children,
      {
        opacity: 0,
        x: -30,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
      },
      "-=0.6"
    );

    // Animate contact information
    tl.fromTo(
      contact.children,
      {
        opacity: 0,
        x: 30,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
      },
      "-=0.8"
    );

    // Animate logo with rotation
    tl.fromTo(
      logo,
      {
        opacity: 0,
        scale: 0.5,
        rotation: -180,
      },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
      },
      "-=0.4"
    );

    // Button hover animations
    const buttonHover = gsap.timeline({ paused: true });
    buttonHover.to(button, {
      scale: 1.05,
      boxShadow: "0 10px 30px rgba(255, 193, 7, 0.4)",
      duration: 0.3,
      ease: "power2.out",
    });

    button.addEventListener("mouseenter", () => buttonHover.play());
    button.addEventListener("mouseleave", () => buttonHover.reverse());

    // Social icons hover animations
    Array.from(social.children).forEach((icon) => {
      const iconHover = gsap.timeline({ paused: true });
      iconHover.to(icon, {
        scale: 1.2,
        y: -5,
        duration: 0.3,
        ease: "power2.out",
      });

      icon.addEventListener("mouseenter", () => iconHover.play());
      icon.addEventListener("mouseleave", () => iconHover.reverse());
    });

    // Logo continuous rotation
    gsap.to(logo, {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: "none",
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-[var(--bg-zinc-900)] text-[var(--text-primary)] py-16 px-6 relative overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-[var(--primary)] rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-[var(--primary)] rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-[var(--primary)] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left Column - CTA */}
          <div className="space-y-8">
            <h2
              ref={headlineRef}
              className="text-3xl lg:text-4xl font-normal leading-tight"
            >
              Need the world's best
              <br />
              <span className="text-[var(--primary)]">multi brand</span> bike
              workshop?
            </h2>

            <button
              ref={buttonRef}
              className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-[var(--button-text-primary)] px-8 py-4 rounded-full font-normal flex items-center gap-3 transition-colors group cursor-pointer"
            >
              Schedule a Pickup
              <ArrowRight
                strokeWidth="0.8"
                className="w-8 h-8 group-hover:translate-x-1 transition-transform"
              />
            </button>

            <div ref={socialRef} className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-[var(--bg-zinc-800)] rounded-full flex items-center justify-center hover:bg-[var(--primary)] hover:text-[var(--button-text-primary)] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[var(--bg-zinc-800)] rounded-full flex items-center justify-center hover:bg-[var(--primary)] hover:text-[var(--button-text-primary)] transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[var(--bg-zinc-800)] rounded-full flex items-center justify-center hover:bg-[var(--primary)] hover:text-[var(--button-text-primary)] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[var(--bg-zinc-800)] rounded-full flex items-center justify-center hover:bg-[var(--primary)] hover:text-[var(--button-text-primary)] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>

            <p className="text-[var(--text-muted)] text-sm">
              Motor & Mechanix © 2023
            </p>
          </div>

          {/* Center Column - Navigation */}
          <div ref={navRef} className="space-y-6">
            <nav className="space-y-4">
              <a
                href="#"
                className="block text-lg hover:text-[var(--primary)] transition-colors"
              >
                Our Workshop
              </a>
              <a
                href="#"
                className="block text-lg hover:text-[var(--primary)] transition-colors"
              >
                Our Services
              </a>
              <a
                href="#"
                className="block text-lg hover:text-[var(--primary)] transition-colors"
              >
                Brands
              </a>
              <a
                href="#"
                className="block text-lg hover:text-[var(--primary)] transition-colors"
              >
                Why us
              </a>
              <a
                href="#"
                className="block text-lg hover:text-[var(--primary)] transition-colors"
              >
                Contact us
              </a>
            </nav>
          </div>

          {/* Right Column - Contact */}
          <div ref={contactRef} className="space-y-6">
            <h3 className="text-[var(--text-primary)] font-semibold text-lg">
              CONTACT US
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--primary)] mt-1 flex-shrink-0" />
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Plot no A110, Khasra 120, Near Kajaria Tiles Showroom, Next to
                  14th Avenue Gaur City-2, Noida Extension.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[var(--primary)]" />
                <a
                  href="tel:8383838300"
                  className="text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
                >
                  8383838300
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[var(--primary)]" />
                <a
                  href="mailto:contact@motorandmechanix.com"
                  className="text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
                >
                  contact@motorandmechanix.com
                </a>
              </div>
            </div>

            {/* Logo */}
            <div ref={logoRef} className="flex justify-end mt-8">
              <div className="w-16 h-16 bg-[var(--primary)] rounded-full flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-[var(--button-text-primary)] rounded-full relative">
                  <div className="absolute inset-1 bg-[var(--button-text-primary)] rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[var(--primary)] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
