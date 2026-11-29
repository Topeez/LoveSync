"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  DATE_IDEAS,
  DATE_IDEA_CATEGORIES,
  COST_LABELS,
  LOCATION_LABELS,
  type DateIdea,
  type DateIdeaCategory,
  type DateIdeaCost,
} from "@/lib/date-ideas";
import {
  DATE_IDEA_STATUS_LABELS,
  DATE_IDEA_STATUS_COLORS,
  type DateIdeaStatus,
  type SavedDateIdea,
} from "@/types/date-ideas";
import { useDateIdeas } from "@/hooks/date-ideas/use-date-ideas";

interface Props {
  coupleId?: string;
}

const COST_BADGE: Record<DateIdeaCost, string> = {
  free: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
  low: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
  high: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
};

function GIcon({ name, className }: { name: string; className?: string }) {
  return (
    <Icon
      icon={name.startsWith("gravity-ui:") ? name : `gravity-ui:${name}`}
      className={className}
      fallback={<Sparkles className={className} />}
    />
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function DateIdeasWidget({ coupleId }: Props) {
  const { savedIdeas, isLoading, saveIdea, updateStatus, removeIdea, isSubmitting } = useDateIdeas(coupleId);

  const [tab, setTab] = useState<"deck" | "saved">("deck");
  const [category, setCategory] = useState<DateIdeaCategory | "all">("all");
  const [deck, setDeck] = useState<DateIdea[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Convert savedIdeas array to a map for quick lookups
  const saved = useMemo(() => {
    return Object.fromEntries(savedIdeas.map((s) => [s.date_idea_id, s]));
  }, [savedIdeas]);

  const buildDeck = useCallback((cat: DateIdeaCategory | "all") => {
    const pool = DATE_IDEAS.filter(
      (i) => (cat === "all" || i.category === cat) && !saved[i.id]
    );
    setDeck(shuffle(pool));
    setIndex(0);
    setFlipped(false);
  }, [saved]);

  // Balíček se staví po načtení a při změně kategorie (ne při každém uložení)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    buildDeck(category);
  }, [category, buildDeck]);

  const current = deck[index];
  const finished = deck.length > 0 && index >= deck.length;

  const next = useCallback(() => {
    setFlipped(false);
    setIndex((i) => Math.min(i + 1, deck.length));
  }, [deck.length]);

  const prev = useCallback(() => {
    setFlipped(false);
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  const handleSave = useCallback(
    async (idea: DateIdea) => {
      if (!coupleId || isSubmitting) return;
      const savedIdea = await saveIdea(idea.id, "saved");
      if (savedIdea) {
        next();
      }
    },
    [coupleId, isSubmitting, saveIdea, next]
  );

  const handleUpdateStatus = useCallback(
    async (s: SavedDateIdea, status: DateIdeaStatus) => {
      await updateStatus(s.id, status);
    },
    [updateStatus]
  );

  const handleRemove = useCallback(
    async (ideaId: string) => {
      const s = saved[ideaId];
      if (!s) return;
      await removeIdea(s.id);
    },
    [saved, removeIdea]
  );

  // Klávesnice: šipky = další/předchozí, mezerník = otočit
  const rootRef = useRef<HTMLDivElement>(null);
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (tab !== "deck") return;
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
    else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      setFlipped((f) => !f);
    }
  };

  const savedList = useMemo(
    () =>
      (Object.values(saved) as SavedDateIdea[])
        .map((s: SavedDateIdea) => ({ s, idea: DATE_IDEAS.find((i) => i.id === s.date_idea_id) }))
        .filter((x): x is { s: SavedDateIdea; idea: DateIdea } => !!x.idea),
    [saved]
  );

  if (isLoading) {
    return (
      <Card className="bg-card shadow-lg border-none rounded-xl">
        <CardContent className="py-6 text-center">
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-muted rounded w-1/2 mx-auto" />
            <div className="h-3 bg-muted rounded w-1/3 mx-auto" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!coupleId) {
    return (
      <Card className="bg-card shadow-lg border-none rounded-xl">
        <CardContent className="py-6 text-muted-foreground text-sm">
          Propojte se s partnerem a získáte nápady na společné rande.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="inset-shadow-muted inset-shadow-xs flex flex-col bg-card shadow-lg border-none rounded-xl h-full">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <GIcon name="heart" className="size-4 text-primary" />
            Nápady na rande
          </CardTitle>
          <div className="flex bg-muted p-0.5 rounded-full text-xs">
            {(["deck", "saved"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "px-3 py-1 rounded-full font-medium transition-colors",
                  tab === t ? "bg-background shadow-sm" : "text-muted-foreground"
                )}
              >
                {t === "deck" ? "Balíček" : `Uložené (${savedList.length})`}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col flex-1 gap-3">
        {tab === "deck" ? (
          <div
            ref={rootRef}
            tabIndex={0}
            onKeyDown={onKeyDown}
            className="flex flex-col flex-1 gap-3 outline-none"
          >
            <div className="flex gap-1.5 -mx-1 px-1 pb-1 overflow-x-auto">
              {[{ value: "all", label: "Vše", icon: "layout-cells" } as const, ...DATE_IDEA_CATEGORIES].map((c) => (
                <button
                  key={c.value}
                  onClick={() => setCategory(c.value)}
                  className={cn(
                    "flex items-center gap-1 px-2.5 py-1 rounded-full text-xs whitespace-nowrap transition-colors cursor-pointer",
                    category === c.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/70"
                  )}
                >
                  <GIcon name={c.icon} className="size-3" />
                  {c.label}
                </button>
              ))}
            </div>

            {finished || deck.length === 0 ? (
              <div className="flex flex-col flex-1 justify-center items-center gap-3 py-8 text-center">
                <GIcon name="heart" className="size-8 text-primary" />
                <p className="font-medium text-sm">
                  {deck.length === 0 ? "V této kategorii už nic nezbylo" : "Prošli jste celý balíček"}
                </p>
                <Button size="sm" onClick={() => buildDeck(category)}>
                  <GIcon name="arrows-rotate-right" className="mr-1 size-4" />
                  Zamíchat znovu
                </Button>
              </div>
            ) : (
              current && (
                <>
                  <button
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    className="group mx-auto w-full md:w-2xl h-56 md:h-112 text-left perspective-distant cursor-pointer"
                    aria-label="Otočit kartu"
                  >
                    <div
                      className={cn(
                        "relative size-full transform-3d transition-transform duration-500",
                        flipped && "rotate-y-180"
                      )}
                    >
                      {/* Přední strana */}
                      <div className="absolute inset-0 flex flex-col justify-between bg-linear-to-br from-primary/15 to-primary/5 p-5 border border-primary/20 rounded-2xl backface-hidden">
                        <div className="flex justify-between items-start">
                          <Badge variant="outline" className={COST_BADGE[current.estimatedCost]}>
                            {COST_LABELS[current.estimatedCost]}
                          </Badge>
                          <span className="text-muted-foreground text-xs">
                            {index + 1} / {deck.length}
                          </span>
                        </div>
                        <div className="flex flex-col items-center gap-3 text-center">
                          <div className="flex justify-center items-center bg-primary/10 rounded-2xl size-14">
                            <GIcon name={current.icon} className="size-7 text-primary" />
                          </div>
                          <h3 className="font-semibold text-lg leading-tight">{current.title}</h3>
                        </div>
                        <p className="text-muted-foreground text-xs text-center">
                          Klikni pro detail
                        </p>
                      </div>

                      {/* Zadní strana */}
                      <div className="absolute inset-0 flex flex-col justify-between bg-card p-5 border border-primary/20 rounded-2xl rotate-y-180 backface-hidden">
                        <div>
                          <p className="mb-1 font-medium text-primary md:text-md text-xs uppercase tracking-wide">
                            {DATE_IDEA_CATEGORIES.find((c) => c.value === current.category)?.label}
                          </p>
                          <p className="text-md md:text-lg leading-relaxed">{current.description}</p>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground md:text-md text-sm">
                          <span className="flex items-center gap-1">
                            <GIcon name="clock" className="size-3.5" />
                            {current.estimatedDuration}
                          </span>
                          <span className="flex items-center gap-1">
                            <GIcon name="map-pin" className="size-3.5" />
                            {LOCATION_LABELS[current.locationType]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <div className="flex gap-2">
                    <Button variant="outline" className="cursor-pointer" size="icon" onClick={prev} disabled={index === 0} title="Předchozí">
                      <GIcon name="arrow-chevron-left" className="size-4" />
                    </Button>
                    <Button variant="secondary" className="flex-1 text-white cursor-pointer" onClick={next}>
                      Přeskočit
                    </Button>
                    <Button className="flex-1 text-white cursor-pointer" onClick={() => handleSave(current)} disabled={isSubmitting}>
                      <GIcon name="bookmark" className="mr-1 size-4" />
                      {isSubmitting ? "Ukládám..." : "Uložit"}
                    </Button>
                    <Button variant="outline" size="icon" className="cursor-pointer" onClick={() => buildDeck(category)} title="Zamíchat">
                      <GIcon name="arrows-rotate-right" className="size-4" />
                    </Button>
                  </div>
                </>
              )
            )}
          </div>
        ) : savedList.length === 0 ? (
          <p className="py-8 text-muted-foreground text-sm text-center">
            Zatím nemáte žádné uložené nápady. Zamíchejte balíček a nějaký si vyberte.
          </p>
        ) : (
          <ul className="space-y-2 pr-1 max-h-72 overflow-y-auto">
            {savedList.map(({ s, idea }) => (
              <li key={s.id} className="flex items-center gap-3 bg-muted/40 p-2.5 rounded-lg">
                <GIcon name={idea.icon} className="size-5 text-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{idea.title}</p>
                  <Badge variant="outline" className={cn("mt-0.5 text-[10px]", DATE_IDEA_STATUS_COLORS[s.status])}>
                    {DATE_IDEA_STATUS_LABELS[s.status]}
                  </Badge>
                </div>
                {s.status !== "done" && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    title={s.status === "planned" ? "Označit jako splněné" : "Naplánovat"}
                    onClick={() => handleUpdateStatus(s, s.status === "planned" ? "done" : "planned")}
                  >
                    <GIcon name={s.status === "planned" ? "check" : "calendar"} className="size-4" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 hover:text-destructive"
                  title="Odebrat"
                  onClick={() => handleRemove(idea.id)}
                >
                  <GIcon name="xmark" className="size-4" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}