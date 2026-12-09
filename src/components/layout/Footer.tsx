
"use client";

import { FormEvent, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Connect your form API or email service here.
  };

  useGSAP(
    () => {
      const footer = footerRef.current;

      if (!footer) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = footer.querySelector("[data-footer-heading]");
        const fields = footer.querySelectorAll("[data-footer-field]");
        const description = footer.querySelector(
          "[data-footer-description]"
        );
        const logo = footer.querySelector("[data-footer-logo]");
        const copyright = footer.querySelector(
          "[data-footer-copyright]"
        );

        // Heading animation
        gsap.from(heading, {
          y: 45,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            once: true,
          },
        });

        // Form fields animation
        gsap.from(fields, {
          y: 25,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: fields[0],
            start: "top 88%",
            once: true,
          },
        });

        // Description animation
        gsap.from(description, {
          x: 35,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: description,
            start: "top 85%",
            once: true,
          },
        });

        // Logo animation
        gsap.from(logo, {
          scale: 0.94,
          opacity: 0,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: logo,
            start: "top 85%",
            once: true,
          },
        });

        // Copyright animation
        gsap.from(copyright, {
          y: 15,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: copyright,
            start: "top 95%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    {
      scope: footerRef,
    }
  );

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#1b1b1b] text-[#f1efeb]"
    >
      <div className="mx-auto max-w-[1800px] px-6 py-6 lg:pb-14 sm:px-10 sm:py-20 lg:px-[5.5%] lg:py-24">
        {/* Top content */}
        <div className="grid grid-cols-1 gap-12  lg:grid-cols-2 lg:gap-16">
          {/* Left: Heading and contact form */}
          <div>
            <h2
              data-footer-heading
              className="max-w-[700px] md:text-[57px] text-[27px]  font-light leading-[0.98] tracking-[-0.055em]"
            >
              Let&apos;s Create
              <br />
              Something Beautiful
              <br />
              Together.
            </h2>

            {/* Contact form */}
            <form
              onSubmit={handleSubmit}
              className="mt-12 max-w-[630px] space-y-6 sm:mt-14"
            >
              {/* Full Name */}
              <div data-footer-field>
                <label
                  htmlFor="footer-name"
                  className="mb-1 block text-sm font-light sm:text-base"
                >
                  Full Name
                </label>

                <input
                  id="footer-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="w-full border-0 border-b border-white/55 bg-transparent px-0 py-1 text-base outline-none transition-colors focus:border-[#b9965b]"
                />
              </div>

              {/* Email */}
              <div data-footer-field>
                <label
                  htmlFor="footer-email"
                  className="mb-1 block text-sm font-light sm:text-base"
                >
                  Email Address
                </label>

                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full border-0 border-b border-white/55 bg-transparent px-0 py-1 text-base outline-none transition-colors focus:border-[#b9965b]"
                />
              </div>

              {/* Phone */}
              <div data-footer-field>
                <label
                  htmlFor="footer-phone"
                  className="mb-1 block text-sm font-light sm:text-base"
                >
                  Phone Number
                </label>

                <input
                  id="footer-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="w-full border-0 border-b border-white/55 bg-transparent px-0 py-1 text-base outline-none transition-colors focus:border-[#b9965b]"
                />
              </div>

              {/* Message */}
              <div data-footer-field>
                <label
                  htmlFor="footer-message"
                  className="mb-1 block text-sm font-light sm:text-base"
                >
                  Message
                </label>

                <textarea
                  id="footer-message"
                  name="message"
                  rows={2}
                  required
                  className="w-full resize-none border-0 border-b border-white/55 bg-transparent px-0 py-1 text-base outline-none transition-colors focus:border-[#b9965b]"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="group mt-4 inline-flex items-center gap-3 border-b border-[#b9965b]/60 pb-2 text-sm text-[#b9965b] transition-colors hover:border-[#b9965b] hover:text-[#d0b17b]"
              >
                Send Inquiry

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </form>
          </div>

          {/* Right: Description and logo */}
          <div className="flex flex-col justify-between lg:pt-[105px]">
            {/* Intro text */}
            <div
              data-footer-description
              className="max-w-[650px] text-sm font-light leading-relaxed sm:text-base md:pl-16 "
            >
              <p>
                Whether you have a question, a vision, or a project in
                mind—we&apos;d love to hear from you.
              </p>

              <p className="font-semibold">
                Every space has a story. Let us help you tell yours.
              </p>
            </div>

            {/* Miraki logo image */}
            <div
              data-footer-logo
              className="relative mt-16 flex h-[330px] w-full max-w-[650px] items-center justify-center self-center sm:h-[430px] lg:mt-20"
            >
              <div className="relative h-full w-full">
                <Image
                  src="/images/logo2.jpg"
                  alt="Miraki Art Walls Decor"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain object-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 border-t border-white/10 pt-6 lg:mt-20 lg:border-t-0 lg:pt-0">
          <p
            data-footer-copyright
            className="text-xs font-light text-white/90 sm:text-sm"
          >
            Copyright: © 2026 MIRAKI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
