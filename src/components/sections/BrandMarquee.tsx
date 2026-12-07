
"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const marqueeText = "\u00A0 Miraki  •  Art  •  Wall  •";

export default function BrandMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;

      if (!track) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const animation = gsap.to(track, {
          xPercent: -50,
          duration: 22,
          ease: "none",
          repeat: -1,
        });

        return () => animation.kill();
      });

      return () => mm.revert();
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[125px] items-center overflow-hidden bg-[#b8b3a8] sm:h-[170px] lg:h-[220px]"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/bg2.jpg"
          alt="Elegant interior detail"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Subtle overlay for text visibility */}
      <div className="absolute inset-0 bg-black/15" />

      {/* Moving text */}
      <div className="relative z-10 w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max items-center whitespace-nowrap"
        >
          {/* First text group */}
          <div className="flex shrink-0 items-center">
            <span className="font-light text-[clamp(3.5rem,10vw,9rem)] leading-none tracking-[-0.055em] text-white">
              {marqueeText}
            </span>
          </div>

          {/* Duplicate for seamless loop */}
          <div
            className="flex shrink-0 items-center"
            aria-hidden="true"
          >
            <span className="font-light text-[clamp(3.5rem,10vw,9rem)] leading-none tracking-[-0.055em] text-white">
              {marqueeText}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
