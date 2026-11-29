"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

export function DashboardPreview() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-preview]",
          { rotateX: 18, y: 80, scale: 0.92, opacity: 0.5, transformPerspective: 1200 },
          {
            rotateX: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 95%",
              end: "top 35%",
              scrub: true,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="-mt-24 cs-container">
      <div
        data-preview
        className="shadow-2xl border rounded-2xl ring-1 ring-primary/10 overflow-hidden origin-top"
      >
        <Image
          src="/lovesync-dashboard.png"
          alt="Dashboard aplikace LoveSync"
          width={1600}
          height={1000}
          className="w-full h-200 object-cover object-top"
          priority={false}
        />
      </div>
    </div>
  );
}