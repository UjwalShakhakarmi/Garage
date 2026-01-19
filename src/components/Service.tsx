"use client";
import { Award, Settings, ThumbsUp, User, Bike } from "lucide-react";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/all";

type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;
const serviceItems = [
  {
    icon: Award,
    title: "100% Customer",
    description: "Satisfaction",
    className:
      "lg:col-start-3 lg:row-start-4 lg:row-span-3 bg-[var(--bg-zinc-800)]",
  },
  {
    icon: Settings,
    title: "Skilled, Trained",
    description: "Technicians",
    className:
      "lg:col-start-4 lg:row-span-3 row-start-5 bg-[var(--bg-zinc-800)]",
  },
  {
    icon: ThumbsUp,
    title: "Additional",
    description: "Quality Checks",
    className: "lg:col-start-5 lg:row-span-3",
  },
  {
    icon: Bike,
    title: "Comprehensive",
    description: "Solutions",
    className: "lg:col-start-4 lg:row-start-4 lg:row-span-3 ",
  },
  {
    icon: User,
    title: "An Easy Servicing",
    description: "Experience",
    className: "lg:col-start-5 lg:row-span-3 bg-[var(--bg-zinc-800)]",
  },
];

const Service = () => {
  const advantagesRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const split = SplitText.create(".header h1", {
      type: "words",
      arira: "hidden",
    });
    // Animate header
    gsap.from(split.words, {
      opacity: 0,
      duration: 3,
      ease: "sine.out",
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".header h1",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    // Animate service items
    gsap.from(".service-item", {
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".service-item",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  return (
    <section className="bg-zinc-900 py-8 lg:py-16">
      <div className="px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-white text-sm font-medium tracking-wider">
            ADVANTAGES & SERVICES
          </h2>
        </div>
        <div className="grid lg:grid-cols-5 grid-cols-2 lg:grid-rows-6 grid-rows-5">
          <div className="lg:col-span-3 col-span-2 lg:row-span-3 row-span-2 flex flex-col items-center space-y-4 py-8">
            <div className="header">
              <h1 className="text-white  text-4xl lg:text-6xl leading-tight mb-6">
                Delivering{" "}
                <span className="bg-[var(--primary)] text-black px-2 py-1 inline-block">
                  excellence
                </span>
                <br />
                in bike care across
                <br />
                <span className="underline decoration-yellow-400 decoration-4 underline-offset-8">
                  Kathmandu Valley.
                </span>
              </h1>
              <p className="text-white/70 text-base leading-relaxed">
                Your trusted partner for top-notch bike care solutions
                throughout
                <span className=" text-yellow-400 decoration-4 underline-offset-8 px-1">
                  Bhaktapur
                </span>
                and{" "}
                <span className=" text-yellow-400 decoration-4 underline-offset-8 px-1">
                  Kathmandu
                </span>
                . Experience excellence with our skilled team & comprehensive
                services.
              </p>
            </div>
          </div>
          {serviceItems.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center text-center space-y-4 service-item ${item.className} lg:px-12 px-6`}
            >
              <ServiceDiv
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;

const ServiceDiv = ({
  icon: Icon,
  title,
  description,
}: {
  icon: IconType;
  title: string;
  description: string;
}) => {
  return (
    <div className="flex flex-col text-left space-y-8">
      <div className="lg:w-16 lg:h-16 w-8 h-8 bg-[var(--primary)] rounded-full flex items-center justify-center">
        <Icon
          className="lg:w-10 lg:h-10 text-[var(--button-text-primary)]"
          strokeWidth={1.2}
        />
      </div>
      <div>
        <h4 className="text-[var(--text-primary)] lg:text-xl">{title}</h4>
        <p className="text-[var(--text-primary)]  lg:text-xl">{description}</p>
      </div>
    </div>
  );
};
