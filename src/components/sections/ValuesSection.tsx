
"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const values = [
  {
    title: "Intention",
    description:
      "Every piece is chosen with purpose—not to fill a wall, but to tell a story.",
  },
  {
    title: "Emotion",
    description:
      "We believe spaces shape how we feel. Our art is designed to inspire, comfort, and restore.",
  },
  {
    title: "Timelessness",
    description:
      "We curate pieces that transcend trends—art that belongs season after season.",
  },
];

export default function ValuesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = section.querySelector("[data-values-heading]");
        const items = section.querySelectorAll("[data-value-item]");
        const watermark = section.querySelector("[data-values-watermark]");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        });

        timeline.from(heading, {
          y: 35,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        });

        timeline.from(
          items,
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power2.out",
          },
          "-=0.4"
        );

        gsap.fromTo(
          watermark,
          {
            opacity: 0,
            scale: 0.96,
          },
          {
            opacity: 1,
            scale: 1,
            duration: 1.4,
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
      className="relative overflow-hidden bg-[#f4f0e9] text-[#1b1b1b]"
    >
      {/* Logo watermark */}
      <div
        data-values-watermark
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <Image
          src="/images/for-background.png"
          alt=""
          width={1200}
          height={1000}
          className="h-[115%] w-[115%] object-contain opacity-[0.2] mix-blend-multiply"
        />
      </div>

      {/* Section content */}
      <div className="relative z-10 mx-auto max-w-[1600px] md:ml-30 px-6 py-20 sm:px-10 sm:py-28  lg:px-[20%] lg:py-36">
        <h2
          data-values-heading
          className="text-3xl font-medium tracking-[-0.04em] md:ml-8 sm:text-4xl lg:text-[40px]"
        >
          What We Stand For.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-8 sm:grid-cols-2 lg:ml-[12%] lg:mt-14 lg:grid-cols-2 lg:gap-x-20">
          {values.map((value) => (
            <div key={value.title} data-value-item>
              <h3 className="text-xs font-semibold tracking-tight">
                {value.title}
              </h3>

              <p className="mt-2 max-w-[350px] text-[11px] font-light leading-relaxed sm:text-xs">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
