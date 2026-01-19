"use client";
import { LocationEditIcon } from "lucide-react";
import React, { useRef, useState } from "react";
type BentoCardProps = {
  src: string;
  title: React.ReactNode;
  description?: string;
  isComingSoon?: boolean;
};
const VideoSection = () => {
  return (
    <div className="py-12 bg-[var(--bg-zinc-900)]">
      <BentoTilt className="relative  h-[80rem] w-[90%] mx-auto overflow-hidden rounded-md md:h-[80vh]">
        <BentoCard
          src="videos/viddo.mov"
          title={
            <>
              <br />
              Expert Care <br /> for Your Vehicle
            </>
          }
          description="Professional bike and car servicing with skilled technicians, quality parts, and transparent pricing. Your trusted partner for all automotive maintenance needs."
          isComingSoon
        />
      </BentoTilt>
    </div>
  );
};

export default VideoSection;
export const BentoTilt = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95) `;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};
export const BentoCard = ({
  src,
  title,
  description,
  isComingSoon,
}: BentoCardProps) => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const hoverButtonRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();

    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => setHoverOpacity(1);
  const handleMouseLeave = () => setHoverOpacity(0);

  return (
    <div className="relative size-full p-5 ">
      <video
        src={src}
        loop
        muted
        autoPlay
        className="absolute left-0 top-0 size-full object-cover object-center "
      />
      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="text-[var(--text-primary)] text-2xl lg:text-7xl font-black tracking-wide anton-regular capitalize ">
            {title}
          </h1>
          {description && (
            <p className="mt-12 max-w-64 text-xs md:text-base">{description}</p>
          )}
        </div>

        {isComingSoon && (
          <div
            ref={hoverButtonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="border-hsla relative flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-gray-100 px-5 py-2 text-xs uppercase text-black"
          >
            {/* Radial gradient hover effect */}
            <div
              className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
              style={{
                opacity: hoverOpacity,
                background: `radial-gradient(100px circle at ${cursorPosition.x}px ${cursorPosition.y}px, #ffd20afb, #0c0c08)`,
              }}
            />
            <LocationEditIcon className="relative z-20" />
            <p className="relative z-20">Book Now</p>
          </div>
        )}
      </div>
    </div>
  );
};
