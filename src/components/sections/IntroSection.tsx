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
      className="bg-[#f4efe9] py-20 text-[#23211f] md:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-12 md:gap-12 md:px-12">
        {/* Text content */}
        <div className="md:col-span-6">
          <p
            data-intro-text
            className="mb-3 text-xs font-normal tracking-[0.01em] text-[#5c5750]"
          >
            The Meaning Behind The Name
          </p>

          <h2
            data-intro-text
            className="font-sans text-4xl font-normal leading-[1.12] tracking-tight text-[#1f1e1c] md:text-[3.25rem]"
          >
            To create with soul,
            <br />
            <span className="inline-block pl-16 sm:pl-24 md:pl-32">
              creativity &amp; love.
            </span>
          </h2>

          <div className="mt-20 max-w-md md:ml-32 md:mt-36">
            <p
              data-intro-text
              className="text-[13.5px] font-normal leading-[1.55] text-[#2b2927]/80"
            >
              MERAKI is a Greek word that captures something rare—the
              act of leaving a piece of yourself in what you create. It
              is the soul behind the work. The passion that turns the
              ordinary into the extraordinary.
            </p>

            <p
              data-intro-text
              className="mt-5 text-[13.5px] font-normal leading-[1.55] text-[#2b2927]/80"
            >
              At MERAKI, we carry this philosophy into everything we
            </p>

            <Link
              data-intro-text
              href="/about"
              className="mt-4 inline-flex items-center gap-1.5 border-b border-[#8f8a82] pb-1 text-[13.5px] font-medium text-[#1f1e1c] transition-opacity hover:opacity-65"
            >
              <span>Our Story</span>
              <span aria-hidden="true" className="text-xs leading-none">
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="md:col-span-6">
          <div
            data-intro-image
            className="relative aspect-6/5 w-full overflow-hidden"
          >
            <Image
              src="/images/Image1.jpg"
              alt="Calm interior with natural textures and soft furnishings"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}