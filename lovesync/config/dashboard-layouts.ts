import { DashboardLayoutType } from "@/types/profile";

export type WidgetKey =
  | "closestEvent" | "loveNote" | "todo"
  | "calendar" | "profile" | "cycle" | "dateIdeas";

type WidgetClasses = Record<WidgetKey, string>;

export const layoutConfig: Record<DashboardLayoutType, WidgetClasses> = {
  // 8+4 / 4+4+4 / 12 / 12
  default: {
    closestEvent: "col-span-12 lg:col-span-8",
    loveNote:     "col-span-12 lg:col-span-4",
    todo:         "col-span-12 md:col-span-6 lg:col-span-4",
    calendar:     "col-span-12 md:col-span-6 lg:col-span-4",
    profile:      "col-span-12 lg:col-span-4",
    cycle:        "col-span-12",
    dateIdeas:    "col-span-12",
  },
  // 6+6 / todo 8 přes dva řádky + kalendář a profil v pravém sloupci
  focus: {
    closestEvent: "col-span-12 md:col-span-6",
    loveNote:     "col-span-12 md:col-span-6",
    todo:         "col-span-12 lg:col-span-8 lg:row-span-2",
    calendar:     "col-span-12 md:col-span-6 lg:col-span-4",
    profile:      "col-span-12 md:col-span-6 lg:col-span-4",
    cycle:        "col-span-12",
    dateIdeas:    "col-span-12",
  },
  // kalendář 8 přes dva řádky + todo a profil v pravém sloupci
  calendar: {
    closestEvent: "col-span-12 lg:col-span-8",
    loveNote:     "col-span-12 lg:col-span-4",
    calendar:     "col-span-12 lg:col-span-8 lg:row-span-2",
    profile:      "col-span-12 md:col-span-6 lg:col-span-4",
    todo:         "col-span-12 md:col-span-6 lg:col-span-4",
    cycle:        "col-span-12",
    dateIdeas:    "col-span-12",
  },
};