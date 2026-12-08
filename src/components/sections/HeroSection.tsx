
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { siteConfig } from "@/data/site";

gsap.registerPlugin(useGSAP);

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .from("[data-hero-image]", {
            scale: 1.08,
            duration: 1.5,
          })
          .from(
            "[data-hero-eyebrow]",
            {
              y: 20,
              opacity: 0,
              duration: 0.7,
            },
            "-=1"
          )
          .from(
            "[data-hero-title]",
            {
              y: 40,
              opacity: 0,
              duration: 1,
            },
            "-=0.5"
          )
          .from(
            "[data-hero-description]",
            {
              y: 20,
              opacity: 0,
              duration: 0.7,
            },
            "-=0.5"
          )
          .from(
            "[data-hero-button]",
            {
              y: 15,
              opacity: 0,
              duration: 0.6,
            },
            "-=0.4"
          );
      });

      return () => media.revert();
    },
    {
      scope: heroRef,
    }
  );

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[85svh] items-center overflow-hidden bg-[#1c1c1a] pt-24 text-white md:min-h-screen"
    >
      {/* Background image */}
      <div
        data-hero-image
        className="absolute inset-0"
      >
        <Image
          src={siteConfig.hero.image}
          alt="MIRAKI interior design"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-12">
        <div className="max-w-2xl">
          <p
            data-hero-eyebrow
            className="mb-6 text-[10px] tracking-[0.25em] text-white/70 md:text-xs"
          >
            {siteConfig.hero.eyebrow}
          </p>

          <h1
            data-hero-title
            className="font-display text-5xl leading-[1.05] md:text-7xl lg:text-[92px]"
          >
            {siteConfig.hero.title}
            <br />

            <span className="italic text-[#b99a67]">
              {siteConfig.hero.titleAccent}
            </span>
          </h1>

          <p
            data-hero-description
            className="mt-6 max-w-md text-sm leading-7 text-white/75 md:text-base"
          >
            {siteConfig.hero.description}
          </p>

          <Link
            data-hero-button
            href={siteConfig.hero.buttonHref}
            className="mt-8 inline-flex items-center border border-white/50 px-6 py-3 text-xs tracking-wide transition-colors duration-300 hover:bg-white hover:text-black"
          >
            {siteConfig.hero.buttonText}
            <span className="ml-3">↗</span>
          </Link>
        </div>
      </div>

      {/* Bottom detail */}
      <div className="absolute bottom-6 right-6 z-10 text-[10px] tracking-[0.2em] text-white/60 md:right-12">
        INTERIORS · ART · LIVING
      </div>
    </section>
  );
}
