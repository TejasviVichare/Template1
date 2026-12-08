"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
  },
];

export default function ConnectSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const background = section.querySelector("[data-connect-background]");
        const content = section.querySelectorAll("[data-connect-content]");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        timeline.fromTo(
          background,
          { scale: 1.05 },
          {
            scale: 1,
            duration: 1.5,
            ease: "power2.out",
          }
        );

        timeline.from(
          content,
          {
            y: 16,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
          },
          "-=0.85"
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#8f2119]"
    >
      <div
        data-connect-background
        className="relative aspect-[2.35/1] min-h-[320px] w-full sm:min-h-[360px] md:min-h-[400px]"
      >
        <Image
          src="/images/contact-background.jpg"
          alt="Miraki contact section background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Floating off-white card */}
        <div className="absolute inset-x-[5.5%] top-[34%] grid h-[40%] min-h-[210px] grid-cols-[92px_minmax(0,1fr)_1px_minmax(0,0.68fr)] items-center gap-x-5 bg-[#f4f1ec] px-5 py-4 text-[#1c1c1c] sm:inset-x-[6.2%] sm:h-[39%] sm:min-h-0 sm:grid-cols-[112px_minmax(0,1fr)_1px_minmax(0,0.72fr)] sm:gap-x-7 sm:px-7 md:grid-cols-[126px_minmax(0,1fr)_1px_minmax(0,0.75fr)] md:gap-x-9 md:px-9 lg:px-11">
          {/* Left square preview image */}
          <div
            data-connect-content
            className="relative aspect-square w-full overflow-hidden bg-[#8f2119]"
          >
            <Image
              src="/images/contact-background.jpg"
              alt="Miraki interior"
              fill
              sizes="(max-width: 640px) 92px, (max-width: 768px) 112px, 126px"
              className="object-cover object-center"
            />
          </div>

          {/* Contact information */}
          <div data-connect-content className="min-w-0">
            <p className="text-[clamp(10px,0.9vw,13px)] font-light tracking-[-0.01em] text-[#3a3a3a]">
              Reach Us
            </p>

            <h2 className="mt-1 text-[clamp(20px,3.1vw,44px)] font-normal leading-[1.08] tracking-[-0.035em] text-[#171717]">
              We&apos;d Love to Connect.
            </h2>

            <div className="mt-3 space-y-1 text-[clamp(10px,0.95vw,13px)] leading-[1.35] text-[#1c1c1c] sm:mt-4">
              <p className="truncate">
                <span className="font-semibold">Email</span>{" "}
                <a
                  href="mailto:hello@miraki.in"
                  className="font-bold transition-opacity hover:opacity-65"
                >
                  hello@miraki.in
                </a>
              </p>

              <p className="truncate">
                <span className="font-semibold">Phone</span>{" "}
                <a
                  href="tel:+917039981090"
                  className="font-normal transition-opacity hover:opacity-65"
                >
                  +91 70399 81090
                </a>
              </p>
            </div>
          </div>

          {/* Vertical divider */}
          <div className="h-[72%] w-px bg-[#b5b0a8]" />

          {/* Social links */}
          <div data-connect-content className="min-w-0 pl-1 sm:pl-2">
            <h3 className="text-[clamp(18px,2.55vw,36px)] font-normal leading-[1.08] tracking-[-0.035em] text-[#171717]">
              Follow
              <br />
              Our Journey.
            </h3>

            <nav
              aria-label="Social media links"
              className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[clamp(10px,0.9vw,13px)] font-normal text-[#262626] sm:mt-4 sm:gap-x-7 md:gap-x-8"
            >
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-60 font-medium"
                >
                  {social.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}