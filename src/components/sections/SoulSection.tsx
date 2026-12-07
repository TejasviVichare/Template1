
"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function SoulSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const background = section.querySelector(
          "[data-soul-background]"
        );

        gsap.fromTo(
          background,
          {
            scale: 1.08,
          },
          {
            scale: 1,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
            },
          }
        );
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
      className="relative h-[422px] overflow-hidden lg:w-full sm:h-[1300px] lg:h-[1300px]"
    >
      <div
        data-soul-background
        className="absolute inset-0"
      >
        <img
      src="/images/bg1.jpg"
      alt="Miraki interior artwork and decor"
    />
      </div>
    </section>
  );
}
