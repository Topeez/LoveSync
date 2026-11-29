import { NextResponse } from "next/server";
import { DATE_IDEAS } from "@/lib/date-ideas";
import { DateIdeaCategory } from "@/types/date-ideas";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") as DateIdeaCategory | null;
  const season = searchParams.get("season") as "spring" | "summer" | "autumn" | "winter" | null;
  const cost = searchParams.get("cost") as "free" | "low" | "medium" | "high" | null;
  const random = searchParams.get("random") === "true";
  const exclude = searchParams.get("exclude")?.split(",") || [];

  let ideas = [...DATE_IDEAS];

  if (category) {
    ideas = ideas.filter((idea) => idea.category === category);
  }
  if (season) {
    ideas = ideas.filter((idea) => idea.season === season || idea.season === "all");
  }
  if (cost) {
    ideas = ideas.filter((idea) => idea.estimatedCost === cost);
  }
  if (exclude.length > 0) {
    ideas = ideas.filter((idea) => !exclude.includes(idea.id));
  }

  if (random && ideas.length > 0) {
    const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
    return NextResponse.json({ idea: randomIdea });
  }

  return NextResponse.json({ ideas });
}