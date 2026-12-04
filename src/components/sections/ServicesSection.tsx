
"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const serviceCards = [
  {
    id: "home-architecture",
    title: "Home &\nArchitecture",
    description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus non",
    href: "/services",
  },
  {
    id: "cafes-restaurants",
    title: "Cafés &\nRestaurants",
    description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus non",
    href: "/services",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-services-intro]",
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
            "[data-service-card]",
            {
              y: 40,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.2,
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
      className="overflow-hidden bg-[#1c1c1c] px-6 py-20 text-white sm:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Intro */}
        <div className="flex flex-col justify-center">
          <p
            data-services-intro
            className="mb-5 text-[10px] uppercase tracking-[0.18em] text-[#b39461]"
          >
            Spaces We Serve
          </p>

          <h2
            data-services-intro
            className="max-w-lg text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            Art Belongs
            <br />
            Everywhere
            <br />
            Life Happens.
          </h2>

          <p
            data-services-intro
            className="mt-6 max-w-sm text-xs leading-6 text-white/60 text-justify"
          >
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus non architecto exercitationem quo impedit incidunt unde aliquid fuga culpa, laboriosam amet pariatur aperiam quis nemo dicta accusamus commodi magnam ab.
        </p>
        </div>

        {/* Service Cards */}
        <div className="flex items-center gap-4 overflow-x-auto pb-4 md:gap-6">
          {serviceCards.map((service) => (
            <article
              key={service.id}
              data-service-card
              className="flex min-h-[280px] min-w-[230px] flex-1 flex-col justify-between border border-white/40 p-6 sm:min-w-[260px] sm:p-8"
            >
              <h3 className="whitespace-pre-line text-xl font-light leading-snug sm:text-2xl">
                {service.title}
              </h3>

              {service.description && (
                <p className="mt-8 text-xs leading-5 text-white/60">
                  {service.description}
                </p>
              )}

              <Link
                href={service.href}
                className="mt-8 inline-flex w-fit items-center gap-2 border-b border-white/40 pb-2 text-xs transition-colors hover:border-white"
              >
                Learn more
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
