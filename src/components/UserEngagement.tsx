"use client";
import { gsap } from "gsap";
import { Bike, MapPin, Wrench, Users } from "lucide-react";
import { useEffect, useRef } from "react";

export default function UserEngagement() {
  const vehiclesRef = useRef<HTMLDivElement>(null);
  const pincodesRef = useRef<HTMLDivElement>(null);
  const providersRef = useRef<HTMLDivElement>(null);
  const usersRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const animateCounter = (
      element: HTMLElement | null,
      endValue: number,
      suffix: string,
      decimals = 0,
    ) => {
      if (!element) return;

      const obj = { value: 0 };
      gsap.to(obj, {
        value: endValue,
        duration: 2.5,
        ease: "power2.out",
        onUpdate: () => {
          element.textContent = obj.value.toFixed(decimals) + suffix;
        },
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      });
    };

    // Animate each counter
    animateCounter(vehiclesRef.current, 3.0, "M+", 1);
    animateCounter(pincodesRef.current, 19, "K+", 0);
    animateCounter(providersRef.current, 11, "K+", 0);
    animateCounter(usersRef.current, 2.8, "M+", 1);
  }, []);
  return (
    <main className="min-h-[40vh] flex items-center justify-center p-8 bg-[var(--bg-primary)]">
      <div ref={containerRef} className="w-full max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {/* Vehicles Served */}
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-2 mb-4">
              <Bike className="w-12 h-12" strokeWidth={1.5} />
            </div>
            <div
              ref={vehiclesRef}
              className="text-5xl md:text-6xl font-light mb-2"
            >
              0.0M+
            </div>
            <div className="text-neutral-600 text-lg">Vehicles Served</div>
          </div>

          {/* Pincodes Covered */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 relative">
              <MapPin
                className="w-12 h-12 absolute left-1/2 -translate-x-[3rem]"
                strokeWidth={1.5}
              />
              <MapPin
                className="w-12 h-12 absolute left-1/2 "
                strokeWidth={1.5}
              />
              <MapPin
                className="w-12 h-12 absolute left-1/2  -translate-x-6 -translate-y-2"
                strokeWidth={1.5}
              />
              <div className="w-12 h-12 opacity-0">
                <MapPin className="w-12 h-12" strokeWidth={1.5} />
              </div>
            </div>
            <div
              ref={pincodesRef}
              className="text-5xl md:text-6xl font-light mb-2"
            >
              0K+
            </div>
            <div className="text-neutral-600 text-lg">Pincodes Covered</div>
          </div>

          {/* Service Providers */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-4">
              <Wrench className="w-12 h-12" strokeWidth={1.5} />
            </div>
            <div
              ref={providersRef}
              className="text-5xl md:text-6xl font-light mb-2"
            >
              0K+
            </div>
            <div className="text-neutral-600 text-lg">Service Providers</div>
          </div>

          {/* Subscribed Users */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-4">
              <Users className="w-12 h-12" strokeWidth={1.5} />
            </div>
            <div
              ref={usersRef}
              className="text-5xl md:text-6xl font-light mb-2"
            >
              0.0M+
            </div>
            <div className="text-neutral-600 text-lg">Subscribed Users</div>
          </div>
        </div>
      </div>
    </main>
  );
}
