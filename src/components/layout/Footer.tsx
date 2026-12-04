
"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com",
  },
  {
    label: "Behance",
    href: "https://behance.net",
  },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const footer = footerRef.current;

      if (!footer) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const contactElements = footer.querySelectorAll(
            "[data-footer-contact]"
          );

          const socialElements = footer.querySelectorAll(
            "[data-footer-social]"
          );

          const logo = footer.querySelector(
            "[data-footer-logo]"
          );

          const bottom = footer.querySelector(
            "[data-footer-bottom]"
          );

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: footer,
              start: "top 80%",
              once: true,
            },
          });

          if (contactElements.length > 0) {
            timeline.fromTo(
              contactElements,
              {
                y: 30,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.12,
                ease: "power3.out",
              }
            );
          }

          if (socialElements.length > 0) {
            timeline.fromTo(
              socialElements,
              {
                y: 25,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.12,
                ease: "power3.out",
              },
              "-=0.35"
            );
          }

          if (logo) {
            timeline.fromTo(
              logo,
              {
                y: 70,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
              },
              "-=0.2"
            );
          }

          if (bottom) {
            timeline.fromTo(
              bottom,
              {
                opacity: 0,
              },
              {
                opacity: 1,
                duration: 0.6,
                ease: "power2.out",
              },
              "-=0.4"
            );
          }
        }
      );

      return () => media.revert();
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="overflow-hidden bg-black px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-16"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Main Footer Content */}
        <div className="border-t border-white/15 pt-8 sm:pt-10">

          {/* Brand + Navigation */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

            {/* Brand */}
            <div data-footer-contact>
              <Link
                href="/"
                className="text-xl font-medium tracking-tight"
              >
                LE:MMA
              </Link>

              <p className="mt-4 max-w-xs text-sm leading-6 text-white/45">
                Independent creative studio crafting
                thoughtful digital experiences.
              </p>
            </div>

            {/* Navigation */}
            <div data-footer-social>
              <p className="mb-5 text-xs text-white/40">
                Navigation
              </p>

              <ul className="space-y-3 text-sm text-white/75">
                {navigation.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors duration-300 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div data-footer-social>
              <p className="mb-5 text-xs text-white/40">
                Contact
              </p>

              <a
                href="mailto:hello@lemma.studio"
                className="text-sm text-white/75 transition-colors duration-300 hover:text-white"
              >
                hello@lemma.studio
              </a>

              <p className="mt-3 text-sm leading-6 text-white/40">
                Have an idea? Let&apos;s talk.
              </p>
            </div>

            {/* Social Links */}
            <div data-footer-social>
              <p className="mb-5 text-xs text-white/40">
                Follow
              </p>

              <ul className="space-y-3 text-sm text-white/75">
                {socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-white"
                    >
                      {item.label}

                      <span
                        aria-hidden="true"
                        className="text-xs text-white/40"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact CTA */}
          <div
            data-footer-contact
            className="mt-12 flex flex-col gap-6 border-t border-white/15 py-8 sm:mt-16 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-xs text-white/40">
                Have a project in mind?
              </p>

              <h3 className="mt-2 text-2xl font-light tracking-tight sm:text-3xl lg:text-4xl">
                Let&apos;s create something meaningful.
              </h3>
            </div>

            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-4 rounded-full border border-white/25 px-6 py-3 text-sm transition-colors duration-300 hover:bg-white hover:text-black"
            >
              Get in touch

              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Large Gradient Wordmark */}
        <div className="mt-10 overflow-hidden sm:mt-16 lg:mt-20">
          <div
            data-footer-logo
            className="select-none text-center text-[19vw] font-light leading-[0.8] tracking-[-0.09em] sm:text-[18vw] lg:text-[17vw]"
            aria-label="LE:MMA"
          >
            <span className="bg-gradient-to-b from-[#bdbdbd] via-[#666666] to-[#050505] bg-clip-text text-transparent">
              LE:MMA
            </span>
          </div>
        </div>

        {/* Footer Bottom */}
        <div
          data-footer-bottom
          className="mt-8 flex items-center justify-between gap-4 text-[10px] font-light text-white/45 sm:mt-12 sm:text-xs"
        >
          <p>
            © {new Date().getFullYear()} All Rights Reserved.
          </p>

          <Link
            href="/"
            className="transition-colors duration-300 hover:text-white"
          >
            Le:mма Studio
          </Link>
        </div>
      </div>
    </footer>
  );
}
