"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronUp, ChevronDown, ArrowUp, ArrowDown } from "lucide-react";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Testimonial {
  id: number;
  title: string;
  content: string;
  author: string;
  role: string;
  avatar: string;
  carImage: string;
  additionalImages: string[];
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    title: "No Extra Service Charge",
    content:
      "Exceptional Service! I was pleasantly surprised by their 'No Extra Service Charge' policy. They fixed my car promptly and the final bill was exactly as quoted. Honest and reliable car repair company.",
    author: "Saurab Tyagi",
    role: "Toyota Fortuner",
    avatar: "/professional-man-avatar.png",
    carImage: "/white-toyota-fortuner-car-repair-shop.jpg",
    additionalImages: ["/car-service-workshop.jpg", "/car-repair-tools.jpg"],
  },
  {
    id: 2,
    title: "Quick & Professional Service",
    content:
      "Outstanding experience! The team was incredibly professional and completed the service faster than expected. Their transparent pricing and quality work has made me a loyal customer.",
    author: "Priya Sharma",
    role: "Honda City",
    avatar: "/professional-woman-avatar.png",
    carImage: "/silver-honda-city-car-service.jpg",
    additionalImages: ["/car-diagnostic-equipment.png", "/car-maintenance.png"],
  },
  {
    id: 3,
    title: "Trusted Car Care",
    content:
      "Been using their services for over 2 years now. Consistently excellent work, fair pricing, and they always explain what needs to be done. Highly recommend for all car maintenance needs.",
    author: "Rajesh Kumar",
    role: "Maruti Swift",
    avatar: "/middle-aged-man-avatar.png",
    carImage: "/red-maruti-swift-car-garage.jpg",
    additionalImages: ["/car-engine-repair.png", "/car-service-center.png"],
  },
];

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const yellowSectionRef = useRef<HTMLDivElement>(null);
  const blueSectionRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const carImageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const avatarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Extract current elements and guard against nulls
      const yellowEl = yellowSectionRef.current;
      const blueEl = blueSectionRef.current;
      const mobileEl = mobileRef.current;
      const carEl = carImageRef.current;
      const contentEl = contentRef.current;
      const avatarsEl = avatarsRef.current;

      // Build arrays only with existing elements
      const bgTargets = [yellowEl, blueEl].filter(Boolean) as HTMLElement[];

      // Initial setup (only for elements that exist)
      if (bgTargets.length) gsap.set(bgTargets, { opacity: 0 });
      if (mobileEl) gsap.set(mobileEl, { x: -100, opacity: 0 });
      if (carEl) gsap.set(carEl, { scale: 0.8, opacity: 0 });
      if (contentEl) gsap.set(contentEl, { y: 50, opacity: 0 });
      if (avatarsEl) gsap.set(avatarsEl, { y: 30, opacity: 0 });

      // Main animation timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      if (bgTargets.length) {
        tl.to(bgTargets, { opacity: 1, duration: 0.4, ease: "power2.out" });
      }

      if (mobileEl) {
        tl.to(
          mobileEl,
          { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
          "-=0.4"
        );
      }

      if (carEl) {
        tl.to(
          carEl,
          { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" },
          "-=0.6"
        );
      }

      if (contentEl) {
        tl.to(
          contentEl,
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
          "-=0.4"
        );
      }

      if (avatarsEl) {
        tl.to(
          avatarsEl,
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
          "-=0.2"
        );
      }

      // Floating animation for mobile mockup
      if (mobileEl)
        gsap.to(mobileEl, {
          y: -10,
          duration: 4,
          ease: "power1.inOut",
          yoyo: true,
          repeat: -1,
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextTestimonial = () => {
    const next = (currentTestimonial + 1) % testimonials.length;
    animateTestimonialChange(next);
  };

  const prevTestimonial = () => {
    const prev =
      currentTestimonial === 0
        ? testimonials.length - 1
        : currentTestimonial - 1;
    animateTestimonialChange(prev);
  };

  const animateTestimonialChange = (newIndex: number) => {
    const tl = gsap.timeline();

    tl.to([carImageRef.current, contentRef.current], {
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: "power2.in",
    })
      .call(() => setCurrentTestimonial(newIndex))
      .to([carImageRef.current, contentRef.current], {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power2.out",
      });
  };

  const currentData = testimonials[currentTestimonial];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-[var(--primary)] overflow-hidden "
    >
      {/* Blue Section */}
      <div
        ref={blueSectionRef}
        className="absolute  bg-blue-600 w-[70%] rounded-l-[30%] h-[82%] top-[50%] right-0 -translate-y-1/2 "
      />

      <div className="relative z-10 container mx-auto px-4 py-20 ">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Side - Navigation & Car Image */}
          <div className="relative">
            {/* Navigation Arrows */}
            <div className="absolute left-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-4">
              <button
                onClick={prevTestimonial}
                className="bg-white/90 hover:bg-white text-testimonial-dark cursor-pointer rounded-full shadow-lg"
              >
                <ArrowUp strokeWidth={0.75} className="h-12 w-12 text-black " />
              </button>
              <button
                onClick={nextTestimonial}
                className="bg-white/90 hover:bg-white text-testimonial-dark cursor-pointer rounded-full shadow-lg"
              >
                <ArrowDown
                  strokeWidth={0.75}
                  className="h-12 w-12 text-black"
                />
              </button>
            </div>

            {/* Car Image */}
            <div className="relative flex justify-end mr-10">
              <img
                ref={carImageRef}
                src={currentData.carImage || "/placeholder.svg"}
                alt={`${currentData.author}'s ${currentData.role}`}
                className="w-full max-w-[32rem] align-right rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="text-white  ">
            <div className="">
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-4">
                  <svg
                    fill="transparent"
                    height="150px"
                    width="150px"
                    version="1.1"
                    id="Capa_1"
                    viewBox="-29.7 -29.7 257.40 257.40"
                    xmlSpace="preserve"
                    stroke="#e3b631"
                    strokeWidth="1"
                  >
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke="#f5ca4c"
                      stroke-width="3.504"
                    >
                      {" "}
                      <g>
                        {" "}
                        <path d="M0,92.905h48.024c-0.821,35-10.748,38.973-23.216,40.107L20,133.608v38.486l5.542-0.297 c16.281-0.916,34.281-3.851,46.29-18.676C82.359,140.125,87,118.893,87,86.3V25.905H0V92.905z"></path>{" "}
                        <path d="M111,25.905v67h47.383c-0.821,35-10.427,38.973-22.895,40.107L131,133.608v38.486l5.222-0.297 c16.281-0.916,34.442-3.851,46.451-18.676C193.199,140.125,198,118.893,198,86.3V25.905H111z"></path>{" "}
                      </g>{" "}
                    </g>
                    <g id="SVGRepo_iconCarrier">
                      {" "}
                      <g>
                        {" "}
                        <path d="M0,92.905h48.024c-0.821,35-10.748,38.973-23.216,40.107L20,133.608v38.486l5.542-0.297 c16.281-0.916,34.281-3.851,46.29-18.676C82.359,140.125,87,118.893,87,86.3V25.905H0V92.905z"></path>{" "}
                        <path d="M111,25.905v67h47.383c-0.821,35-10.427,38.973-22.895,40.107L131,133.608v38.486l5.222-0.297 c16.281-0.916,34.442-3.851,46.451-18.676C193.199,140.125,198,118.893,198,86.3V25.905H111z"></path>{" "}
                      </g>{" "}
                    </g>
                  </svg>
                  <div className="text-6xl font-normal mb-4 ">Testimonials</div>
                </div>
              </div>

              <div ref={contentRef}>
                <h3 className="text-3xl font-semibold mb-6 text-balance">
                  {currentData.title}
                </h3>

                <p className="text-lg leading-relaxed mb-8 text-white/90 text-pretty">
                  {currentData.content}
                </p>

                <div className="mb-8">
                  <div className="font-semibold text-xl">
                    {currentData.author}
                  </div>
                  <div className="text-white/70">{currentData.role}</div>
                </div>
              </div>

              {/* Customer Avatars */}
              <div ref={avatarsRef} className="flex gap-4">
                {testimonials.map((testimonial, index) => (
                  <button
                    key={testimonial.id}
                    onClick={() => animateTestimonialChange(index)}
                    className={`relative transition-all duration-300 cursor-pointer ${
                      index === currentTestimonial
                        ? "scale-110 ring-4 ring-white/50 rounded-full"
                        : "hover:scale-105"
                    }`}
                  >
                    <img
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.author}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
