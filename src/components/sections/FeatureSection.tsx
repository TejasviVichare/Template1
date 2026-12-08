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

const OVERLAP_BASE_COLOR = "#09090b"; // Darker base color when an image is behind
const OVERLAP_BASE_OPACITY = 0.45; // Keeps the transparent overlap feel
const CLIPPED_LAYER_OPACITY = 0.6; // Keeps the photo-clipped transparency effect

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
      const baseTextTargets = section.querySelectorAll<HTMLElement>(
        "[data-feature-base-text]"
      );
      const clippedHeadingLayers = section.querySelectorAll<HTMLElement>(
        "[data-feature-clipped-heading]"
      );
      const clippedCtaLayers = section.querySelectorAll<HTMLElement>(
        "[data-feature-clipped-cta]"
      );
      const ctaGroup = section.querySelector<HTMLElement>(
        "[data-feature-cta]"
      );

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const getTravelDistance = () => window.innerHeight * 0.95;

          gsap.set(mainImages, { opacity: 0 });
          gsap.set(mainImages[0], { opacity: 1 });

          gsap.set(movingImages, {
            xPercent: -50,
            yPercent: -50,
            y: getTravelDistance,
            scale: 0.65,
            opacity: 0,
          });

          gsap.set([clippedHeadingLayers, clippedCtaLayers], {
            opacity: 0,
          });

          if (ctaGroup) {
            gsap.set(ctaGroup, {
              y: 0,
              opacity: 1,
            });
          }

          const firstImageStart = ctaGroup ? 0.3 : 0;
          const totalDuration = firstImageStart + images.length + 0.65;

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: `+=${totalDuration * 1100}`,
              pin: true,
              scrub: 1.2,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // 1. Subtitle + link moves upward ahead of the first image, then returns after the last image
          if (ctaGroup) {
            const lastImageEnd = firstImageStart + images.length;

            timeline.to(
              ctaGroup,
              {
                y: () => -getTravelDistance() * 0.65,
                opacity: 0,
                duration: 0.55,
                ease: "power2.in",
              },
              0
            );

            timeline.set(
              ctaGroup,
              {
                y: () => getTravelDistance() * 0.55,
                opacity: 0,
              },
              lastImageEnd - 0.15
            );

            timeline.to(
              ctaGroup,
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: "power2.out",
              },
              lastImageEnd - 0.1
            );
          }

          images.forEach((_, index) => {
            const movingImage = movingImages[index];
            const clippedHeading = clippedHeadingLayers[index];
            const clippedCta = clippedCtaLayers[index];
            const start = firstImageStart + index;

            // 2. Travel bottom to top behind the text stack
            timeline.fromTo(
              movingImage,
              { y: getTravelDistance },
              {
                y: () => -getTravelDistance(),
                duration: 1,
                ease: "none",
              },
              start
            );

            // 3. Fade in and out cleanly
            timeline.fromTo(
              movingImage,
              { opacity: 0 },
              { opacity: 1, duration: 0.2, ease: "power1.out" },
              start
            );
            timeline.to(
              movingImage,
              { opacity: 0, duration: 0.2, ease: "power1.in" },
              start + 0.8
            );

            // 4. Scale up at center (start + 0.5), then scale back down
            timeline.fromTo(
              movingImage,
              { scale: 0.65 },
              {
                scale: 1.2,
                duration: 0.5,
                ease: "power2.out",
              },
              start
            );
            timeline.to(
              movingImage,
              {
                scale: 0.65,
                duration: 0.5,
                ease: "power2.in",
              },
              start + 0.5
            );

            // 5. Darken base text while preserving transparency, and show the photo-clipped text layer
            if (baseTextTargets.length > 0) {
              timeline.to(
                baseTextTargets,
                {
                  color: OVERLAP_BASE_COLOR,
                  opacity: OVERLAP_BASE_OPACITY,
                  duration: 0.22,
                  ease: "power1.inOut",
                },
                start + 0.24
              );
              timeline.to(
                baseTextTargets,
                {
                  color: textColor,
                  opacity: 1,
                  duration: 0.24,
                  ease: "power1.inOut",
                },
                start + 0.56
              );
            }

            if (clippedHeading) {
              timeline.to(
                clippedHeading,
                {
                  opacity: CLIPPED_LAYER_OPACITY,
                  duration: 0.22,
                  ease: "power1.inOut",
                },
                start + 0.24
              );
              timeline.to(
                clippedHeading,
                {
                  opacity: 0,
                  duration: 0.24,
                  ease: "power1.inOut",
                },
                start + 0.56
              );
            }

            if (clippedCta) {
              timeline.to(
                clippedCta,
                {
                  opacity: CLIPPED_LAYER_OPACITY,
                  duration: 0.22,
                  ease: "power1.inOut",
                },
                start + 0.24
              );
              timeline.to(
                clippedCta,
                {
                  opacity: 0,
                  duration: 0.24,
                  ease: "power1.inOut",
                },
                start + 0.56
              );
            }

            // 6. Crossfade large opposite image
            if (index > 0) {
              timeline.to(
                mainImages[index - 1],
                {
                  opacity: 0,
                  duration: 0.25,
                  ease: "none",
                },
                start + 0.38
              );
              timeline.to(
                mainImages[index],
                {
                  opacity: 1,
                  duration: 0.25,
                  ease: "none",
                },
                start + 0.38
              );
            }
          });
        }
      );

      return () => media.revert();
    },
    {
      scope: sectionRef,
      dependencies: [images, textColor],
      revertOnUpdate: true,
    }
  );

  const imageOrder = imagePosition === "left" ? "md:order-1" : "md:order-2";
  const contentOrder = imagePosition === "left" ? "md:order-2" : "md:order-1";

  const clippedTextStyle = (src: string) => ({
    backgroundImage: `linear-gradient(rgba(9, 9, 11, 0.35), rgba(9, 9, 11, 0.35)), url("${src}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
  });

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

      {/* Text stack over sliding background images */}
      <div
        className={`relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center sm:px-12 md:px-10 lg:px-16 ${contentOrder}`}
      >
        {/* Base text layer (z-30) */}
        <div className="relative z-30 max-w-md">
          <div className="relative">
            <h2
              data-feature-base-text
              className="whitespace-pre-line text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              {title}
            </h2>

            {/* Photo-clipped heading layers (z-40) */}
            {images.map((item) => (
              <h2
                key={`clipped-h2-${item.src}`}
                data-feature-clipped-heading
                aria-hidden="true"
                style={clippedTextStyle(item.src)}
                className="pointer-events-none absolute inset-0 hidden whitespace-pre-line text-3xl font-light leading-tight tracking-tight opacity-0 md:block sm:text-4xl lg:text-5xl"
              >
                {title}
              </h2>
            ))}
          </div>

          <div data-feature-cta className="flex flex-col items-center">
            <div className="relative flex flex-col items-center">
              <div
                data-feature-base-text
                className="flex flex-col items-center"
              >
                {subtitle && (
                  <p
                    style={{ color: accentColor }}
                    className="mt-5 text-[10px] uppercase tracking-[0.2em] sm:text-xs"
                  >
                    {subtitle}
                  </p>
                )}

                <Link
                  href={buttonHref}
                  className="mt-6 inline-flex items-center gap-2 border-b border-current/40 pb-2 text-xs transition-opacity hover:opacity-70"
                >
                  {buttonText}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>

              {/* Photo-clipped CTA layers (z-40) */}
              {images.map((item) => (
                <div
                  key={`clipped-cta-${item.src}`}
                  data-feature-clipped-cta
                  aria-hidden="true"
                  style={clippedTextStyle(item.src)}
                  className="pointer-events-none absolute inset-0 hidden flex-col items-center opacity-0 md:flex"
                >
                  {subtitle && (
                    <p className="mt-5 text-[10px] uppercase tracking-[0.2em] sm:text-xs">
                      {subtitle}
                    </p>
                  )}

                  <span className="mt-6 inline-flex items-center gap-2 border-b border-current/40 pb-2 text-xs">
                    {buttonText}
                    <span>↗</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop moving images (z-20 behind the text stack) */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden md:block">
          {images.map((item) => (
            <div
              key={item.src}
              data-feature-moving-image
              className="absolute left-1/2 top-1/2 aspect-[4/3] w-[72%] max-w-md overflow-hidden shadow-xl"
              style={{ opacity: 0 }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 75vw, 35vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}