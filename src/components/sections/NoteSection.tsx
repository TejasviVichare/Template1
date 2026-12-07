
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function NoteSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const background = section.querySelector(
          "[data-note-background]"
        );

        const overlay = section.querySelector(
          "[data-note-overlay]"
        );

        const frame = section.querySelector(
          "[data-note-frame]"
        );

        const heading = section.querySelector(
          "[data-note-heading]"
        );

        const paragraph = section.querySelector(
          "[data-note-paragraph]"
        );

        const team = section.querySelector(
          "[data-note-team]"
        );

        const button = section.querySelector(
          "[data-note-button]"
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        // Background image zoom
        timeline.fromTo(
          background,
          {
            scale: 1.08,
          },
          {
            scale: 1,
            duration: 1.8,
            ease: "power2.out",
          }
        );

        // White overlay fade-in
        timeline.fromTo(
          overlay,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 1.2,
          },
          "-=1.4"
        );

        // Note frame entrance
        timeline.from(
          frame,
          {
            y: 35,
            opacity: 0,
            duration: 1.1,
          },
          "-=0.8"
        );

        // Heading
        timeline.from(
          heading,
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        );

        // Message
        timeline.from(
          paragraph,
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.45"
        );

        // Team sign-off
        timeline.from(
          team,
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.4"
        );

        // CTA
        timeline.from(
          button,
          {
            y: 15,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.3"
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
      className="relative overflow-hidden bg-[#f3f0e9] text-[#202020]"
    >
      {/* Background image */}
      <div
        data-note-background
        className="absolute inset-0"
      >
        <Image
          src="/images/NoteSection.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* White overlay */}
      <div
        data-note-overlay
        className="absolute inset-0 bg-white/80"
      />

      {/* Section content */}
      <div className="relative z-10 flex min-h-[480px] items-center justify-center px-5 py-20 sm:min-h-[580px] sm:px-10 sm:py-28 lg:min-h-[650px] lg:py-32">
        {/* Framed note */}
        <div
          data-note-frame
          className="relative w-full max-w-[850px] px-6 py-10 sm:px-12 sm:py-14 lg:px-20 lg:py-16"
        >
          {/* Heading */}
          <h2
            data-note-heading
            className="text-center text-2xl tracking-[-0.04em] sm:text-3xl lg:text-4xl font-bold"
          >
            A Note From MIRAKI.
          </h2>

          {/* Brand message */}
          <div
            data-note-paragraph
            className="mx-auto mt-6 max-w-[620px] text-center text-[10px] font-light leading-[1.8] text-[#45433f] sm:mt-8 sm:text-xs"
          >
            <p>
              We spend our days chasing deadlines, building careers,
              and navigating a world that rarely slows down. When we
              finally return home, we deserve more than just a place
              to stay. We deserve a space that restores us.
            </p>

            <p className="mt-3">
              Through thoughtfully curated art and decor, our goal
              is simple: to help people create a home that sparks
              inspiration, calms the mind, and makes them feel truly
              alive again. That is why we exist.
            </p>
          </div>

          {/* Team sign-off */}
          <p
            data-note-team
            className="mt-5 text-center text-[10px] font-bold sm:mt-6 sm:text-xs"
          >
            The MIRAKI Team
          </p>

          {/* CTA */}
          <div
            data-note-button
            className="mt-6 flex justify-center sm:mt-8"
          >
            <Link
              href="/collections"
              className="group inline-flex items-center gap-3 bg-[#949494] px-6 py-3 text-[10px] font-light text-white transition-colors duration-300 hover:bg-[#b9965b] sm:text-xs"
            >
              Explore Collection

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
