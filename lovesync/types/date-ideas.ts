export type DateIdeaCategory =
  | "romantic"
  | "adventure"
  | "cozy"
  | "outdoor"
  | "creative"
  | "food"
  | "wellness"
  | "culture";

export interface DateIdea {
  id: string;
  title: string;
  description: string;
  category: DateIdeaCategory;
  estimated_cost: "free" | "low" | "medium" | "high";
  estimated_duration: string;
  location_type: "home" | "outdoor" | "venue" | "varies";
  season?: "spring" | "summer" | "autumn" | "winter" | "all";
  tags: string[];
  icon: string;
}

export interface CoupleDateIdea {
  id: string;
  couple_id: string;
  date_idea_id: string;
  status: "saved" | "planned" | "done" | "dismissed";
  planned_date?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface DateIdeaWithStatus extends DateIdea {
  couple_status?: "saved" | "planned" | "done" | "dismissed";
  planned_date?: string;
  notes?: string;
}

export type DateIdeaStatus = "saved" | "planned" | "done" | "dismissed";

export interface SavedDateIdea {
  id: string;
  date_idea_id: string;
  status: DateIdeaStatus;
  planned_date: string | null;
  notes: string | null;
  created_at: string;
}

export const DATE_IDEA_STATUS_LABELS: Record<DateIdeaStatus, string> = {
  saved: "Uloženo",
  planned: "Plánováno",
  done: "Hotovo",
  dismissed: "Zamítnuto",
};

export const DATE_IDEA_STATUS_COLORS: Record<DateIdeaStatus, string> = {
  saved: "bg-blue-100 text-blue-700",
  planned: "bg-yellow-100 text-yellow-700",
  done: "bg-green-100 text-green-700",
  dismissed: "bg-gray-100 text-gray-700",
};