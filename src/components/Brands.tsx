"use client";
import React, { useRef, memo } from "react";
import { ArrowRight } from "lucide-react";

const Brands = memo(() => {
  const brandsRef = useRef<HTMLDivElement>(null);

  const brands = [
    { name: "MARUTI SUZUKI", isMultiLine: true },
    { name: "TATA" },
    { name: "HYUNDAI" },
    { name: "Ford" },
    { name: "TOYOTA" },
    { name: "HONDA" },
    { name: "RENAULT" },
    { name: "ISUZU" },
    { name: "VW" },
    { name: "KIA" },
    { name: "Mahindra" },
    { name: "View More", isViewMore: true },
  ];

  return (
    <section
      ref={brandsRef}
      className="bg-[var(--bg-zinc-900)] py-16 lg:py-24"
      role="region"
      aria-labelledby="brands-heading"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <h2
            id="brands-heading"
            className="text-[var(--text-primary)] text-sm font-medium tracking-wider mb-8"
          >
            OUR BRANDS
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            <div>
              <h3 className="text-[var(--text-primary)] text-3xl lg:text-6xl font-normal leading-tight mb-6">
                <span className="bg-[var(--primary)] text-[var(--button-text-primary)] px-2 py-1 inline-block">
                  Brands
                </span>{" "}
                we serve
                <div className="w-full h-1 bg-[var(--primary)] mt-2"></div>
              </h3>
            </div>

            <div>
              <p className="text-[var(--text-primary)]/70 text-base leading-relaxed">
                Experience a seamless journey to unlocking your vehicle&apos;s
                peak performance. Our efficient process ensures quality care and
                satisfaction.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 ">
            {/* Brand logos grid */}
            {brands.map((brand, index) => (
              <div
                key={index}
                className={`${
                  brand.isViewMore
                    ? "bg-[var(--primary)] hover:bg-[var(--primary-hover)]"
                    : " border border-[var(--border-zinc-700)] hover:bg-[var(--bg-zinc-800)]"
                }  p-6 flex items-center justify-center h-32 hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                  brand.isViewMore ? "group" : ""
                }`}
              >
                {brand.isViewMore ? (
                  <div className="flex items-center gap-2 text-[var(--button-text-primary)] font-noral">
                    <span>{brand.name}</span>
                    <ArrowRight
                      className="w-8 h-8 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1}
                    />
                  </div>
                ) : (
                  <div
                    className={`text-[var(--text-primary)] font-normal ${
                      brand.isMultiLine ? "text-sm text-center " : "text-lg"
                    }`}
                  >
                    {brand.isMultiLine
                      ? brand.name
                          .split(" ")
                          .map((part, i) => <div key={i}>{part}</div>)
                      : brand.name}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

Brands.displayName = "Brands";

export default Brands;
