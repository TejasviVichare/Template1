
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const serviceCards = [
  {
    title: "Home & Architecture",
    description:
      "Create a sanctuary that restores you. Art that turns a house into a home.",
    href: "#",
  },
  {
    title: "Cafés & Restaurants",
    description:
      "Craft atmospheres that invite people, warmth, character and soul.",
    href: "#",
  },
  {
    title: "Hotels & Hospitality",
    description:
      "Create memorable experiences through thoughtful art and design.",
    href: "#",
  },
  {
    title: "Retail & Shopping",
    description:
      "Bring spaces to life with art that connects with every visitor.",
    href: "#",
  },
  {
    title: "Workspaces",
    description:
      "Inspire creativity and create environments where ideas can grow.",
    href: "#",
  },
  {
    title: "Cultural Spaces",
    description:
      "Celebrate culture and community through meaningful visual experiences.",
    href: "#",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;

      if (!section || !viewport || !track) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>(
            track.querySelectorAll("[data-service-card]")
          );

          // Every card starts slightly lower.
          gsap.set(cards, { y: 45 });

          const getDistance = () =>
            Math.max(0, track.scrollWidth - viewport.clientWidth);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${getDistance() + window.innerHeight * 0.3}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Paragraph and cards move together horizontally.
          tl.to(
            track,
            {
              x: () => -getDistance(),
              duration: 5,
              ease: "none",
            },
            0
          );

          // Cards rise into their final aligned position,
          // one after another as the horizontal movement happens.
          tl.to(
            cards,
            {
              y: 0,
              duration: 0.7,
              stagger: 0.5,
              ease: "power2.out",
            },
            0.15
          );
        }
      );

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#1c1c1c] text-white"
    >
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col justify-center px-6 py-16 sm:px-10 lg:px-[5%] lg:py-20">

        {/* Headline stays at the top while scrolling */}
        <div className="shrink-0">
          <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#bca47c]">
            Spaces We Serve
          </p>

          <h2 className="max-w-[700px] text-4xl leading-[1.12] tracking-[-0.04em] sm:text-5xl lg:text-[56px]">
            Art Belongs
            <br />
            Everywhere
            <br />
            Life Happens.
          </h2>
        </div>

        {/* Horizontal moving content below the headline */}
        <div
          ref={viewportRef}
          className="mt-12 w-full overflow-x-auto lg:mt-16 lg:overflow-hidden"
        >
          <div
            ref={trackRef}
            className="flex w-max items-start gap-6 will-change-transform lg:gap-8"
          >
            {/* Paragraph moves with the cards */}
            <div className="flex w-[300px] shrink-0 items-center sm:w-[380px] lg:w-[400px]">
              <p className="text-justify text-xs leading-6 text-white/70">
                We believe art should not be confined to galleries. It belongs
                in the spaces where life unfolds—where we work, rest, create
                and connect. Art is designed to elevate any environment. Not
                through noise or excess—but through warmth, texture and quiet
                beauty that makes every space feel intentional.
              </p>
            </div>

            {/* Cards: all finish at the same vertical level */}
            {serviceCards.map((card, index) => (
              <article
                key={index}
                data-service-card
                className="flex h-[280px] w-[280px] shrink-0 flex-col justify-between border border-white/40 p-7 sm:w-[318px] sm:p-8"
              >
                <div>
                  <h3 className="max-w-[230px] text-2xl leading-[1.3] tracking-[-0.03em]">
                    {card.title}
                  </h3>

                  <p className="mt-10 max-w-[250px] text-xs leading-5 text-white/65">
                    {card.description}
                  </p>
                </div>

                <a
                  href={card.href}
                  className="group flex w-fit items-center gap-2 border-b border-white/30 pb-2 text-xs"
                >
                  Learn more
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
