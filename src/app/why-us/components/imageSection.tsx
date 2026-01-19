"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ImageSection = () => {
  const revealerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!revealerRef.current) return;

    const masks = gsap.utils.toArray<HTMLElement>(".img-mask");

    if (masks.length > 1) {
      gsap.to(masks[1], {
        height: "0%",
        ease: "none",
        scrollTrigger: {
          trigger: ".revealer",
          start: "top top",
          pin: true,
          end: "+=100%",
          scrub: 0.5,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <style jsx>{`
        section {
          position: relative;
          height: 100vh;
          font-size: 50px;
          text-align: center;
          line-height: 100vh;
        }

        .img-mask {
          position: absolute;
          height: 100%;
          width: 100%;
          overflow: hidden;
          display: flex;
          justify-content: center;
        }

        .img-mask img {
          height: 100vh;
        }

        .overlay {
          width: 100%;
          height: 100%;
          position: absolute;
        }
      `}</style>

      <section ref={revealerRef} className="revealer my-12">
        <div className="img-mask">
          <img
            src="https://unsplash.it/800/450?image=766"
            alt="Background layer 1"
          />
        </div>
        <div className="img-mask">
          <img
            src="https://unsplash.it/800/450?image=1080"
            alt="Background layer 2"
          />
        </div>

        <div className="overlay">
          {" "}
          <h1>Gallery</h1>
        </div>
      </section>
    </>
  );
};

export default ImageSection;
