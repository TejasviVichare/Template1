
"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function SpaceGivesBackSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const image = section.querySelector("[data-space-image]");
        const heading = section.querySelector("[data-space-heading]");
        const paragraphs = section.querySelectorAll(
          "[data-space-copy]"
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        });

        // Image reveal
        timeline.fromTo(
          image,
          {
            clipPath: "inset(0 0 0 100%)",
            scale: 1.08,
          },
          {
            clipPath: "inset(0 0 0 0%)",
            scale: 1,
            duration: 1.3,
            ease: "power3.out",
          }
        );

        // Heading entrance
        timeline.from(
          heading,
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.8"
        );

        // Description and closing statement
        timeline.from(
          paragraphs,
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
          },
          "-=0.4"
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
      className="overflow-hidden bg-[#f4f0e9] text-[#25231f]"
    >
      <div className="mx-auto grid max-w-[1800px] grid-cols-[1fr_0.9fr] items-stretch gap-5 px-5 py-12 sm:gap-8 sm:px-10 sm:py-16 lg:grid-cols-2 lg:gap-8 lg:px-[6.5%] lg:py-24">

        {/* Left: Interior image */}
        <div className="relative min-h-[300px]  sm:min-h-[420px] lg:min-h-[580px]">
          <div
            data-space-image
            className="absolute inset-0"
          >
            <Image
              src="/images/section.jpg"
              alt="Beautiful staircase with a curated gallery wall and warm interior details"
              fill
              sizes="(max-width: 668px) 55vw, 50vw"
              className=" object-center"
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className="flex flex-col justify-between py-1 sm:py-2 lg:py-0">

          {/* Heading */}
          <h2
            data-space-heading
            className="text-[clamp(1.25rem,3.1vw,3.5rem)] font-light leading-[1.08] tracking-[-0.045em] text-[#ad9161]"
          >
            A Space That
            <br />
         &nbsp;&nbsp;&nbsp;&nbsp;   Gives Back.
          </h2>

          {/* Description */}
          <div className="mt-10 space-y-5 sm:mt-16 lg:mt-20 lg:max-w-[460px] lg:pl-20 text-justify">

            <p
              data-space-copy
              className="text-[9px] font-light leading-[1.65] sm:text-[11px] lg:text-sm"
            >
              Modern life demands everything from you. Long hours.
              Endless noise. The weight of expectations. By the time
              you walk through your door, you aren&apos;t looking for
              more stimulation. You&apos;re looking for silence. A place
              where you can finally exhale. We believe your environment
              should meet you there. Not with clutter or noise—but with
              texture, colour, and meaning that slow your pulse and
              quiet your mind. Because a beautiful room doesn&apos;t
              just look good. It feels like safety. Like belonging.
              Like coming up for air.
            </p>

            <p
              data-space-copy
              className="text-[9px] font-semibold leading-[1.6] sm:text-[11px] lg:text-sm"
            >
              After a long day, your space should do more than welcome
              you home—it should make you feel alive again.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
