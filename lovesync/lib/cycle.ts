import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export type CyclePhase = "menstruation" | "follicular" | "ovulation" | "luteal" | "pms";

export function getCyclePhase(
  today: Date,
  lastPeriodStart: Date,
  cycleLength: number,
  periodLength: number,
): CyclePhase {
  // Normalize both dates to UTC midnight to avoid timezone issues
  // dayjs handles this better than raw Date.getTime()
  const todayStart = dayjs(today).tz("Europe/Prague").startOf("day");
  const periodStart = dayjs(lastPeriodStart).tz("Europe/Prague").startOf("day");

  const diffDays = todayStart.diff(periodStart, "day");
  const dayIndex = ((diffDays % cycleLength) + cycleLength) % cycleLength;

  if (dayIndex < periodLength) return "menstruation";

  const ovulationDay = cycleLength - 14;

  if (Math.abs(dayIndex - ovulationDay) <= 1) return "ovulation";

  if (dayIndex >= ovulationDay) {
    if (cycleLength - dayIndex <= 5) return "pms";
    return "luteal";
  }

  return "follicular";
}

export function getDaysUntilNextPeriod(
  today: Date,
  lastPeriodStart: Date,
  cycleLength: number,
): number {
  const todayStart = dayjs(today).tz("Europe/Prague").startOf("day");
  const periodStart = dayjs(lastPeriodStart).tz("Europe/Prague").startOf("day");

  const diffDays = todayStart.diff(periodStart, "day");
  const dayIndex = ((diffDays % cycleLength) + cycleLength) % cycleLength;
  return cycleLength - dayIndex;
}