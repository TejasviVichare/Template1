
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-intro-text]", {
          y: 35,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });

        gsap.from("[data-intro-image]", {
          clipPath: "inset(8% 8% 8% 8%)",
          scale: 1.08,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="bg-[#f4f0e9] py-20 text-[#242321] md:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 md:gap-20 md:px-12">
        {/* Text content */}
        <div>
          <p
            data-intro-text
            className="mb-4 text-[10px] tracking-[0.2em] text-[#8d795b]"
          >
            THE MEANING BEHIND THE NAME
          </p>

          <h2
            data-intro-text
            className="font-display text-4xl leading-tight md:text-5xl"
          >
            To create with soul,
            <br />
            creativity & love.
          </h2>

          <div className="mt-10 max-w-md md:ml-12">
            <p
              data-intro-text
              className="text-sm leading-7 text-black/60"
            >
              MIRAKI is a design studio that believes every space
              should reflect the people who live, work, and create
              within it. We bring together thoughtful design,
              natural materials, and meaningful details to create
              interiors that feel personal and timeless.
            </p>

            <Link
              data-intro-text
              href="/about"
              className="mt-6 inline-block border-b border-[#8d795b] pb-2 text-xs transition-opacity hover:opacity-60"
            >
              Our Story ↗
            </Link>
          </div>
        </div>

        {/* Image */}
        <div
          data-intro-image
          className="relative aspect-[4/5] overflow-hidden"
        >
          <Image
            src="/images/intro-interior.jpg"
            alt="Calm interior with natural textures and soft furnishings"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
