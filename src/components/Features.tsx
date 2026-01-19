"use client";
import React, { useRef, memo } from "react";
import {
  Settings,
  ArrowRight,
  Wrench,
  Palette,
  Shield,
  Snowflake,
  CarFront,
  Paintbrush,
  Bike,
  ShieldPlus,
} from "lucide-react";

const Features = memo(() => {
  const servicesRef = useRef<HTMLDivElement>(null);
  return (
    <div className="mb-18 ">
      <div
        ref={servicesRef}
        className="mt-16 bg-[var(--primary)] rounded-2xl p-8 lg:p-12 relative overflow-hidden max-w-[90%] mx-auto"
        role="region"
        aria-labelledby="features-heading"
      >
        <div className="flex items-center mb-12 gap-4">
          <div className="w-12 h-12 lg:w-16 lg:h-16 bg-[var(--button-text-primary)]/10 rounded-full flex items-center justify-center">
            <Settings
              className="w-6 h-6 lg:w-12 lg:h-12 text-[var(--button-text-primary)]"
              strokeWidth={1.4}
            />
          </div>
          <h2
            id="features-heading"
            className="text-[var(--button-text-primary)] text-2xl lg:text-7xl font-black tracking-wide anton-regular"
          >
            OUR FEATURE SERVICES
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h3 className="text-[var(--secondary)] text-2xl lg:text-5xl font-normal leading-tight">
              <span className="underline decoration-[var(--secondary)] decoration-2 underline-offset-4">
                Comprehensive bike
              </span>
              <br />
              <span className="underline decoration-[var(--secondary)] decoration-2 underline-offset-4">
                care solutions tailored
              </span>
              <br />
              <span className="underline decoration-[var(--secondary)] decoration-2 underline-offset-4">
                to your needs.
              </span>
            </h3>
            <p className="text-[var(--button-text-primary)]/70  leading-relaxed">
              A range of personalized bike services designed for your
              convenience. From routine maintenance to intricate repairs,
              we&apos;ve got you covered.
            </p>
            <button className="bg-[var(--secondary)] hover:bg-[var(--secondary-hover)] active:bg-[var(--secondary-dark)] text-[var(--button-text-secondary)] font-semibold px-8 py-4 rounded-full flex items-center gap-3 transition-all duration-300 hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[var(--secondary)]/30">
              <span className="font-normal">View All</span>
              <ArrowRight
                className="w-6 h-6 text-[var(--button-text-secondary)] transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
              />
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-[color:var(--primary)/0.5] rounded-lg hover:bg-[color:var(--primary)/0.7] hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.02] group">
              <div className="flex items-center gap-4">
                <Wrench className="w-6 h-6 text-black" strokeWidth={1.4} />
                <span className="text-black font-normal text-lg">
                  Periodic Maintenance Service
                </span>
              </div>
              <ArrowRight
                className="w-6 h-6 text-black transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-[color:var(--primary)/0.5] rounded-lg hover:bg-[color:var(--primary)/0.7] hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.02] group">
              <div className="flex items-center gap-4">
                <Palette className="w-6 h-6 text-black" strokeWidth={1.4} />
                <span className="text-black font-normal text-lg">
                  Denting and Painting
                </span>
              </div>
              <ArrowRight
                className="w-6 h-6 text-black transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-[color:var(--primary)/0.5] rounded-lg hover:bg-[color:var(--primary)/0.7] hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.02] group">
              <div className="flex items-center gap-4">
                <ShieldPlus className="w-6 h-6 text-black" strokeWidth={1.4} />
                <span className="text-black font-normal text-lg">
                  Bike Inspection
                </span>
              </div>
              <ArrowRight
                className="w-6 h-6 text-black transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-[color:var(--primary)/0.5] rounded-lg hover:bg-[color:var(--primary)/0.7] hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.02] group">
              <div className="flex items-center gap-4">
                <Snowflake className="w-6 h-6 text-black" strokeWidth={1.4} />
                <span className="text-black font-normal text-lg">
                  Expert Recommendations
                </span>
              </div>
              <ArrowRight
                className="w-6 h-6 text-black transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-[color:var(--primary)/0.5] rounded-lg hover:bg-[color:var(--primary)/0.7] hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.02] group">
              <div className="flex items-center gap-4">
                <Bike className="w-6 h-6 text-black" strokeWidth={1.4} />
                <span className="text-black font-normal text-lg">
                  BIke Care Service
                </span>
              </div>
              <ArrowRight
                className="w-6 h-6 text-black transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-[color:var(--primary)/0.5] rounded-lg hover:bg-[color:var(--primary)/0.7] hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.02] group">
              <div className="flex items-center gap-4">
                <Paintbrush className="w-6 h-6 text-black" strokeWidth={1.4} />
                <span className="text-black font-normal text-lg">
                  Full Body Paint
                </span>
              </div>
              <ArrowRight
                className="w-6 h-6 text-black transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

Features.displayName = "Features";

export default Features;
