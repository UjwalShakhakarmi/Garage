"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import PricingCard from "./components/pricing-card";
import Sidebar from "./components/sidebar";
import ComparisonTable from "./components/comparison-table";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.from(titleRef.current, {
        opacity: 0,
        y: -30,
        duration: 0.8,
        ease: "power3.out",
      });

      // Animate cards with stagger
      gsap.from(".pricing-card", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2,
      });

      // Animate table rows
      gsap.from(".table-row", {
        opacity: 0,
        x: -20,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.6,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[var(--bg-primary)] mt-24"
    >
      <div className="flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 p-8 md:p-12">
          {/* Title Section */}
          <div ref={titleRef} className="mb-12">
            <h1 className="text-4xl md:text-5xl font-light mb-2 text-[var(--text-primary)]">
              Choose Your <br /> Perfect Plan{" "}
              <span className="text-2xl">🚲</span>
            </h1>
          </div>

          {/* Pricing Cards */}
          <div ref={cardsRef} className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <PricingCard
                title="Bike Premium"
                badge="Most Popular 🔥"
                price="₹6499"
                description="Get your Bike/Scooter covered with 24/7 RSA across India up to..."
                isPopular={true}
              />
              <PricingCard
                title="Bike Pro"
                price="₹1299"
                description="Get your Bike/Scooter covered with 24/7 RSA across India up to..."
              />
              <PricingCard
                title="Bike Basic"
                price="₹999"
                description="Get your Bike/Scooter covered with 24/7 RSA across India up to..."
              />
            </div>
          </div>

          {/* Comparison Table */}
          <ComparisonTable />
        </div>
      </div>
    </div>
  );
}
