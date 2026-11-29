"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export function HeroMotion({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const split = SplitText.create("[data-hero='subtitle']", {
                    type: "words",
                });

                const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
                tl.from("[data-hero='badge']", {
                    y: -20,
                    opacity: 0,
                    duration: 0.6,
                })
                    .from(
                        "[data-hero='title']",
                        { y: 40, opacity: 0, duration: 0.9 },
                        "-=0.3",
                    )
                    .from(
                        split.words,
                        { y: 16, opacity: 0, duration: 0.5, stagger: 0.025 },
                        "-=0.5",
                    )
                    .from(
                        "[data-hero='cta'] > *",
                        {
                            y: 20,
                            opacity: 0,
                            duration: 0.6,
                            stagger: 0.1,
                            clearProps: "opacity,transform",
                        },
                        "-=0.3",
                    );

                gsap.utils
                    .toArray<HTMLElement>("[data-blob]")
                    .forEach((el, i) => {
                        gsap.to(el, {
                            yPercent: i % 2 ? -40 : 40,
                            ease: "none",
                            scrollTrigger: {
                                trigger: root.current,
                                start: "top top",
                                end: "bottom top",
                                scrub: true,
                            },
                        });
                    });

                return () => split.revert();
            });

            return () => mm.revert();
        },
        { scope: root },
    );

    return (
        <div ref={root} className={className}>
            {children}
        </div>
    );
}
