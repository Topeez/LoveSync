"use client";

import { useRef } from "react";
import { Icon } from "@iconify/react";
import { Sparkles } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: "calendar",
    title: "Společný kalendář",
    desc: "Oba vidíte stejné plány v reálném čase. Rande, povinnosti i cesty přehledně rozlišené barvami.",
    className: "md:col-span-2 md:row-span-2",
    big: true,
  },
  {
    icon: "check",
    title: "Společné úkoly",
    desc: "Nákup, pošta, domácnost. Odškrtávejte a prioritizujte spolu.",
    className: "",
  },
  {
    icon: "heart",
    title: "Love notes",
    desc: "Pošlete partnerovi vzkaz, který ho zahřeje uprostřed dne.",
    className: "",
  },
  {
    icon: "dice-3",
    title: "Nápady na rande",
    desc: "Zamíchejte balíček a vyberte si, co zažijete příště.",
    className: "",
  },
  {
    icon: "star",
    title: "Milníky",
    desc: "Zaznamenejte si všechno důležité, co jste spolu už zažili.",
    className: "",
  },
  {
    icon: "droplet",
    title: "Sledování cyklu a tipy",
    desc: "Partner vidí aktuální fázi a ví, jak být oporou.",
    className: "md:col-span-2",
  },
  {
    icon: "list-check",
    title: "Bucket list",
    desc: "Naplánujte si, co byste chtěli spolu dokázat.",
    className: "md:col-span-2",
  },
] as const;

const STATS = [
  { value: 7, suffix: "", label: "barevných motivů" },
  { value: 3, suffix: "", label: "rozložení dashboardu" },
  { value: 100, suffix: " %", label: "zdarma na začátek", },
];

export function Features() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-head] > *", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-head]", start: "top 85%" },
        });

        gsap.set("[data-card]", { opacity: 0, y: 60, scale: 0.96 });
        ScrollTrigger.batch("[data-card]", {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.12,
            }),
        });

        // Jemný parallax ikon při scrollu
        gsap.utils.toArray<HTMLElement>("[data-icon]").forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 ? -14 : 14,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        // Count-up statistik
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const state = { v: 0 };
          gsap.to(state, {
            v: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = Math.round(state.v).toString();
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="py-24 cs-container">
      <div data-head className="mb-14 text-center">
        <h2 className="font-bold text-3xl sm:text-5xl tracking-tight">
          Jedno místo pro váš společný čas
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Kalendář, úkoly, vzkazy i nápady na rande. Bez přepínání mezi pěti
          aplikacemi.
        </p>
      </div>

      <div className="gap-4 grid md:grid-cols-4 auto-rows-[minmax(180px,auto)]">
        {FEATURES.map((f) => (
          <article
            key={f.title}
            data-card
            className={cn(
              "group relative flex flex-col justify-between bg-card p-6 border hover:border-primary/40 rounded-3xl overflow-hidden transition-colors",
              f.className,
              "big" in f && f.big && "md:p-10"
            )}
          >
            <div className="-top-10 -right-10 absolute bg-primary/10 opacity-0 group-hover:opacity-100 blur-3xl rounded-full size-40 transition-opacity" />
            <div
              data-icon
              className="relative flex justify-center items-center bg-primary/10 mb-6 rounded-2xl size-12"
            >
              <Icon
                icon={`gravity-ui:${f.icon}`}
                className="size-6 text-primary"
                fallback={<Sparkles className="size-6 text-primary" />}
              />
            </div>
            <div className="relative">
              <h3 className={cn("mb-2 font-semibold text-xl", "big" in f && f.big && "text-3xl")}>
                {f.title}
              </h3>
              <p className="text-muted-foreground">{f.desc}</p>
            </div>
          </article>
        ))}
      </div>

      <dl className="flex flex-col items-center gap-6 md:grid grid-cols-3 mt-16 text-center">
        {STATS.map((s) => (
          <div key={s.label}>
            <dt className="order-2 mt-1 text-muted-foreground text-sm">{s.label}</dt>
            <dd className="font-bold tabular-nums text-primary text-4xl sm:text-6xl">
              <span data-count={s.value}>0</span>
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}