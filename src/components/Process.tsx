"use client";
import React, { useRef, memo } from "react";
import { Home, Search, CheckCircle } from "lucide-react";

const Process = memo(() => {
  const processRef = useRef<HTMLDivElement>(null);

  const processSteps = [
    {
      icon: Home,
      title: "Free Home Pickup",
      description: "Convenient pickup service for hassle-free car care.",
    },
    {
      icon: Search,
      title: "50+ Point Inspection",
      description: "Ensuring peak condition, safety, and reliability.",
    },
    {
      icon: CheckCircle,
      title: "Thorough Repair Process",
      description:
        "Professional repair with quality parts and skilled technicians.",
    },
  ];

  return (
    <section ref={processRef} className="bg-zinc-900 py-16 lg:py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <h2 className="text-white text-sm font-medium tracking-wider mb-8">
            OUR PROCESS
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            <div>
              <h3 className="text-white text-3xl lg:text-4xl font-light leading-tight mb-6">
                Streamlined{" "}
                <span className="bg-[var(--primary)] text-black px-2 py-1 inline-block">
                  steps
                </span>{" "}
                to your car&apos;s
                <br />
                <span className="underline decoration-yellow-400 decoration-4 underline-offset-8">
                  optimal performance.
                </span>
              </h3>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left side - Mobile and Desktop mockups */}
            <div className="space-y-8">
              {/* Desktop/Tablet mockup */}
              <div className="bg-zinc-800 rounded-2xl p-6 shadow-2xl">
                <div className="bg-black rounded-lg p-8 text-center">
                  <h4 className="text-white text-2xl font-light mb-4">
                    REPAIR AND SERVICE
                  </h4>
                  <button className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                    Book Your Slot
                  </button>
                </div>
              </div>
            </div>

            {/* Right side - Process steps */}
            <div className="space-y-12">
              {processSteps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="flex gap-6 group">
                    <div className="w-16 h-16 bg-[var(--primary)] rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <IconComponent className="w-8 h-8 text-black" />
                    </div>
                    <div>
                      <h4 className="text-white text-xl font-light mb-2">
                        {step.title}
                      </h4>
                      <p className="text-white/70 text-base leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}

              <div className="pt-8">
                <p className="text-white/70 text-base leading-relaxed mb-6">
                  Experience a seamless journey to unlock your vehicle&apos;s
                  peak performance. Our efficient process ensures quality care
                  and satisfaction.
                </p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

Process.displayName = "Process";

export default Process;
