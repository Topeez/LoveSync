"use client";

import { useRef } from "react";
import { UserPlus, Link2, Palette, CalendarHeart, Heart } from "lucide-react";
import { gsap,  useGSAP } from "@/lib/gsap";

const steps = [
  {
    title: "Vytvořte si účet",
    description:
      "Zaregistrujte se během pár vteřin e-mailem nebo přes Google účet. Vše je zdarma a bezpečné.",
    icon: UserPlus,
  },
  {
    title: "Pozvěte svou polovičku",
    description:
      "Získáte unikátní párovací kód. Pošlete ho partnerovi nebo partnerce a jakmile ho zadá, vaše světy se propojí.",
    icon: Link2,
  },
  {
    title: "Přizpůsobte si profil",
    description:
      "Nahrajte společnou fotku na pozadí, vyplňte detaily jako velikosti oblečení (pro dárky!) nebo jazyk lásky.",
    icon: Palette,
  },
  {
    title: "Nastavte výročí",
    description:
      "Zadejte datum začátku vztahu. Aplikace vypočítá váš společný „Level“ a začne odpočítávat dny do dalšího výročí.",
    icon: CalendarHeart,
  },
  {
    title: "Plánujte a sdílejte",
    description:
      "Plňte společný kalendář, přidávejte sny do bucket listu nebo si pošlete zamilovaný vzkaz přes Love Notes.",
    icon: Heart,
  },
];

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const timeline = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-line]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: {
              trigger: timeline.current,
              start: "top 65%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          const icon = step.querySelector("[data-step-icon]");
          const body = step.querySelector("[data-step-body]");

          gsap.from(body, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 80%", once: true },
          });

          gsap.fromTo(
            icon,
            { scale: 1, backgroundColor: "var(--muted)" },
            {
              scale: 1.2,
              backgroundColor: "var(--secondary)",
              duration: 0.35,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: step,
                start: "top 60%",
                end: "bottom 60%",
                toggleActions: "play reverse play reverse",
              },
            }
          );
        });

        gsap.from("[data-sticky] > *", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="py-16 md:py-28 cs-container">
      <div className="items-start gap-12 lg:gap-20 grid lg:grid-cols-[1fr_1.3fr]">
        <div data-sticky className="lg:top-32 lg:sticky">
        
          <h2 className="font-bold text-3xl md:text-5xl tracking-tight">
            Jak začít se LoveSync?
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Pět jednoduchých kroků k lepší organizaci vašeho vztahu.
          </p>
        </div>

        <div ref={timeline} className="relative">
          <div className="top-0 bottom-0 left-6 absolute bg-primary/20 w-0.5" />
          <div
            data-line
            className="top-0 bottom-0 left-6 absolute bg-primary w-0.5 origin-top"
          />

          {steps.map(({ title, description, icon: StepIcon }, i) => (
            <div key={title} data-step className="relative pb-14 last:pb-0 pl-20">
              <div
                data-step-icon
                className="top-0 left-6 z-10 absolute flex justify-center items-center bg-muted border-4 border-background rounded-full size-12 -translate-x-1/2"
              >
                <StepIcon className="size-5 text-background" />
              </div>
              <div data-step-body className="space-y-2 pt-1">
                <span className="font-bold text-primary text-sm uppercase tracking-wider">
                  Krok {i + 1}
                </span>
                <h3 className="font-bold text-2xl tracking-tight">{title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}