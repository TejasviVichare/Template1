
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FeatureSectionProps = {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
  image: string;
  imageAlt: string;
  imagePosition?: "left" | "right";
  background: string;
  textColor: string;
  accentColor?: string;
};

export default function FeatureSection({
  title,
  subtitle,
  buttonText,
  buttonHref,
  image,
  imageAlt,
  imagePosition = "left",
  background,
  textColor,
  accentColor = "currentColor",
}: FeatureSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

 
useGSAP(
  () => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const section = sectionRef.current;

        if (!section) return;

        const imageElement = section.querySelector(
          "[data-feature-image]"
        );

        const contentElements = section.querySelectorAll(
          "[data-feature-content]"
        );

        if (imageElement) {
          gsap.fromTo(
            imageElement,
            { scale: 1.08 },
            {
              scale: 1,
              duration: 1.3,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 75%",
                once: true,
              },
            }
          );
        }

        if (contentElements.length > 0) {
          gsap.fromTo(
            contentElements,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.15,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 75%",
                once: true,
              },
            }
          );
        }
      }
    );

    return () => media.revert();
  },
  { scope: sectionRef }
);


  const imageOrder =
    imagePosition === "left"
      ? "md:order-1"
      : "md:order-2";

  const contentOrder =
    imagePosition === "left"
      ? "md:order-2"
      : "md:order-1";

  return (
    <section
      ref={sectionRef}
      style={{ backgroundColor: background, color: textColor }}
      className="grid grid-cols-1 overflow-hidden md:min-h-[75svh] md:grid-cols-2"
    >
      {/* Image */}
      <div
        className={`relative min-h-[55svh] ${imageOrder}`}
      >
       <Image
  data-feature-image
  src={image}
  alt={imageAlt}
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
  className="object-cover object-center"
/>
      </div>

      {/* Content */}
      <div
        className={`flex items-center justify-center px-6 py-20 text-center sm:px-12 md:px-10 lg:px-16 ${contentOrder}`}
      >
        <div className="max-w-md">
          <h2
            data-feature-content
            className="whitespace-pre-line text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>

          {subtitle && (
            <p
              data-feature-content
              style={{ color: accentColor }}
              className="mt-5 text-[10px] tracking-wide sm:text-xs"
            >
              {subtitle}
            </p>
          )}

          <Link
            data-feature-content
            href={buttonHref}
            className="mt-8 inline-flex items-center gap-2 border-b border-current/40 pb-2 text-xs transition-opacity hover:opacity-70"
          >
            {buttonText}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
