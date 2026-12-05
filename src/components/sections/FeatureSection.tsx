
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type FeatureImage = {
  src: string;
  alt: string;
};

type FeatureSectionProps = {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
  images: FeatureImage[];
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
  images,
  imagePosition = "left",
  background,
  textColor,
  accentColor = "currentColor",
}: FeatureSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section || images.length === 0) return;

      const mainImages = section.querySelectorAll<HTMLElement>(
        "[data-feature-main-image]"
      );

      const movingImages = section.querySelectorAll<HTMLElement>(
        "[data-feature-moving-image]"
      );

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const getTravelDistance = () => window.innerHeight * 1.15;

          gsap.set(mainImages, { opacity: 0 });
          gsap.set(mainImages[0], { opacity: 1 });

          gsap.set(movingImages, {
            xPercent: -50,
            yPercent: -50,
            y: getTravelDistance,
            scale: 0.65,
            opacity: 0,
          });

          const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: `+=${images.length * 1200}`,
            pin: true,
            scrub: 1.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
          });

          images.forEach((_, index) => {
            const movingImage = movingImages[index];

            // Image travels upward through the content area.
            timeline.fromTo(
              movingImage,
              {
                y: getTravelDistance,
                opacity: 0,
              },
              {
                y: () => -getTravelDistance(),
                opacity: 1,
                duration: 1,
                ease: "none",
              },
              index
            );

            // Scale up at the center, then scale down as it exits.
            timeline.fromTo(
              movingImage,
              {
                scale: 0.65,
              },
              {
                scale: 1.2,
                duration: 0.5,
                ease: "none",
              },
              index + 0.25
            );

            timeline.to(
              movingImage,
              {
                scale: 0.75,
                duration: 0.5,
                ease: "none",
              },
              index + 0.75
            );

            // Crossfade the large image on the opposite side.
            if (index > 0) {
              timeline.to(
                mainImages[index - 1],
                {
                  opacity: 0,
                  duration: 0.2,
                  ease: "none",
                },
                index + 0.45
              );

              timeline.to(
                mainImages[index],
                {
                  opacity: 1,
                  duration: 0.2,
                  ease: "none",
                },
                index + 0.45
              );
            }
          });
        }
      );

      return () => media.revert();
    },
    {
      scope: sectionRef,
      dependencies: [images],
      revertOnUpdate: true,
    }
  );

  const imageOrder =
    imagePosition === "left" ? "md:order-1" : "md:order-2";

  const contentOrder =
    imagePosition === "left" ? "md:order-2" : "md:order-1";

  return (
    <section
      ref={sectionRef}
      style={{ backgroundColor: background, color: textColor }}
      className="grid grid-cols-1 md:min-h-[100svh] md:grid-cols-2"
    >
      {/* Large image with crossfade */}
      <div
        className={`relative min-h-[55svh] overflow-hidden md:min-h-[100svh] ${imageOrder}`}
      >
        {images.map((item, index) => (
          <div
            key={item.src}
            data-feature-main-image
            className="absolute inset-0"
            style={{ opacity: index === 0 ? 1 : 0 }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Text and moving images */}
      <div
        className={`relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 py-20 text-center sm:px-12 md:px-10 lg:px-16 ${contentOrder}`}
      >
        {/* Moving image layer */}
        <div className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden md:block">
          {images.map((item, index) => (
            <div
              key={item.src}
              data-feature-moving-image
              className="absolute left-1/2 top-1/2 aspect-[4/3] w-[75%]"
              style={{ opacity: 0 }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 75vw, 40vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Fixed content while section is pinned */}
        <div className="relative z-20 max-w-md">
          <h2 className="whitespace-pre-line text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          {subtitle && (
            <p
              style={{ color: accentColor }}
              className="mt-5 text-[10px] tracking-wide sm:text-xs"
            >
              {subtitle}
            </p>
          )}

          <Link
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
