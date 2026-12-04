
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-cta-content]",
            {
              y: 30,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.15,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            "[data-cta-image]",
            {
              scale: 1.06,
            },
            {
              scale: 1,
              duration: 1.4,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
                once: true,
              },
            }
          );
        }
      );

      return () => media.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[80svh] items-center overflow-hidden text-white md:min-h-screen"
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          data-cta-image
          src="/images/CTASection.png"
          alt="Warm, art-filled living room interior"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
        <div className="max-w-xl">
          <p
            data-cta-content
            className="mb-5 text-[10px] uppercase tracking-[0.18em] text-[#d0b17d]"
          >
            Art Made for You
          </p>

          <h2
            data-cta-content
            className="text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            Your space is unique.
            <br />
            Your art should be too.
          </h2>

          <p
            data-cta-content
            className="mt-6 max-w-md text-xs leading-6 text-white/80"
          >
            Every space tells a story. Let your art tell yours.
            Discover pieces that reflect your style and vision.
          </p>

          <div
            data-cta-content
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/projects"
              className="border border-white px-6 py-3 text-xs transition-colors hover:bg-white hover:text-black"
            >
              Explore Collection
            </Link>

            <Link
              href="/contact"
              className="border border-[#b39461] bg-[#b39461] px-6 py-3 text-xs text-black transition-colors hover:bg-transparent hover:text-white"
            >
              Custom Art
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
