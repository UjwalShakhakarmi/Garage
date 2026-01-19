"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight, MoveRight } from "lucide-react";
import Image from "next/image";
import React, { useEffect } from "react";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const AboutUs = () => {
  const cngContainerRef = React.useRef<HTMLElement>(null);
  const co2Ref = React.useRef<HTMLDivElement>(null);
  const imageRef = React.useRef<HTMLDivElement>(null);
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const subheadingRef = React.useRef<HTMLHeadingElement>(null);
  const descriptionRef = React.useRef<HTMLParagraphElement>(null);
  const counterRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const animateCO2Counter = (
      element: HTMLElement | null,
      endValue: number
    ) => {
      if (!element) return;

      const obj = { value: 0 };
      gsap.to(obj, {
        value: endValue,
        duration: 2.5,
        ease: "power2.out",
        onUpdate: () => {
          element.textContent = Math.floor(obj.value).toLocaleString();
        },
        scrollTrigger: {
          trigger: cngContainerRef.current,
          start: "top 80%",
          once: true,
        },
      });
    };

    // Set initial opacity to 0
    gsap.set(
      [
        imageRef.current,
        headingRef.current,
        subheadingRef.current,
        descriptionRef.current,
        counterRef.current,
        buttonRef.current,
      ],
      { opacity: 0 }
    );

    // Create animation timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: cngContainerRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    // Animate elements in sequence
    tl.to(imageRef.current, {
      opacity: 1,
      duration: 0.6,
      ease: "power2.out",
    })
      .to(
        headingRef.current,
        {
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.3"
      )
      .to(
        subheadingRef.current,
        {
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.2"
      )
      .to(
        descriptionRef.current,
        {
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.2"
      )
      .to(
        counterRef.current,
        {
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.2"
      )
      .to(
        buttonRef.current,
        {
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.2"
      );

    animateCO2Counter(co2Ref.current, 579999);
  }, []);
  return (
    <section
      ref={cngContainerRef}
      className="bg-[var(--bg-primary)] py-20 px-12"
    >
      <div className=" mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div ref={imageRef} className="relative  rounded-3xl overflow-hidden">
            <img
              src="./pexels-olly-3822843.jpg"
              alt="Technicians working on CNG conversion in workshop"
              className="object-cover rounded-2xl"
            />
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <h2 ref={headingRef} className="text-4xl md:text-7xl font-normal">
              <span className="text-blue-600">Bike</span>
              <span className="text-yellow-500">Care</span>
            </h2>

            <h3
              ref={subheadingRef}
              className="text-3xl md:text-4xl font-normal text-balance"
            >
              Expert Motorbike Servicing & Repair
            </h3>

            <p
              ref={descriptionRef}
              className="text-neutral-600 text-lg leading-relaxed"
            >
              With service centers across Kathmandu and Bhaktapur, we specialize
              in comprehensive motorbike maintenance and repair. From routine
              servicing to complex engine repairs, our expert mechanics handle
              all makes and models with precision. We use genuine and
              high-quality aftermarket parts, ensuring your bike runs at peak
              performance. Our technicians are certified and trained on the
              latest diagnostic equipment, delivering reliable repairs and
              maintenance that keep you safely on the road.
            </p>

            <div ref={counterRef} className="space-y-2">
              <div className="flex items-baseline gap-2">
                <div ref={co2Ref} className="text-6xl md:text-7xl font-normal">
                  0
                </div>
                <span className="text-2xl font-semibold">+</span>
              </div>
              <p className="text-neutral-600 text-lg">
                Bikes Serviced & Repaired
              </p>
            </div>

            <button
              ref={buttonRef}
              className="flex items-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-[var(--button-text-primary)] font-normal px-6 py-3 rounded-lg transition-colors"
            >
              Know More
              <MoveRight strokeWidth={0.75} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
