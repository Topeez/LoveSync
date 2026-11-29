"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-cta]", {
          opacity: 0,
          y: 40,
          scale: 0.97,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 80%" },
        });
        gsap.to("[data-blob]", {
          yPercent: -30,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="pb-24 max-w-5xl cs-container">
      <div
        data-cta
        className="relative bg-primary px-6 sm:px-16 py-16 rounded-[2rem] overflow-hidden text-primary-foreground text-center"
      >
        <div data-blob className="-top-20 -left-20 absolute bg-white/15 blur-3xl rounded-full size-72" />
        <div data-blob className="-right-20 -bottom-20 absolute bg-white/10 blur-3xl rounded-full size-72" />
        <h2 className="relative font-bold text-background text-3xl sm:text-5xl tracking-tight">
          Začněte plánovat spolu
        </h2>
        <p className="relative opacity-90 mx-auto mt-4 max-w-xl text-muted">
          Vytvořte si účet, pozvěte partnera a za minutu máte společný prostor.
        </p>
        <Button asChild size="lg" variant="secondary" className="relative mt-8 text-white">
          <Link href="/register">Vyzkoušet zdarma</Link>
        </Button>
      </div>
    </section>
  );
}