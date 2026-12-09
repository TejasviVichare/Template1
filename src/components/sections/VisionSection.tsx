
"use client";

import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function VisionSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const eyebrow = section.querySelector("[data-vision-eyebrow]");
        const heading = section.querySelector("[data-vision-heading]");
        const description = section.querySelector(
          "[data-vision-description]"
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        });

        // Small label
        timeline.from(eyebrow, {
          y: 15,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
        });

        // Main heading
        timeline.from(
          heading,
          {
            y: 45,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.3"
        );

        // Supporting paragraph
        timeline.from(
          description,
          {
            y: 30,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.6"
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
      className="relative overflow-hidden bg-[#1b1b1b] text-[#f4f1eb]"
    >
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-10 px-6 py-20 sm:px-10 sm:py-24 md:grid-cols-2 md:items-center md:gap-14 lg:px-[10%] lg:py-32">
        {/* Left: Vision heading */}
        <div>
          <p
            data-vision-eyebrow
            className="mb-5 text-[10px] font-light tracking-[0.12em] text-white/65 sm:text-xs"
          >
            Our Vision
          </p>

          <h2
            data-vision-heading
            className="max-w-[560px] text-[clamp(2.2rem,3.2vw,4.5rem)] font-light leading-[1.05] tracking-[-0.045em]"
          >
            A World Where Every
            <br className="hidden lg:block" />&nbsp;&nbsp; Space Tells a Story.
          </h2>
        </div>

        {/* Right: Vision description */}
        <div className="md:pl-4 lg:pl-10">
          <p
            data-vision-description
            className="max-w-[520px] md:pt-3 text-xs font-light leading-[1.8] text-white/65 sm:text-sm"
          >
            We envision a future where homes, workplaces, cafes and
            creative spaces are not defined only by furniture and walls,
            but by the emotions they evoke and the stories they tell.
            Through thoughtfully curated art and decor, we help create
            environments that feel personal, alive and timeless.
          </p>
        </div>
      </div>
    </section>
  );
}
