'use server'

import { notifyPartner } from "@/lib/couple-utils";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { ActionResult } from "@/types/actions";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export async function createEvent(formData: FormData): Promise<ActionResult> {
  const title = formData.get("title") as string;
  const location = formData.get("location") as string;
  const coupleId = formData.get("coupleId") as string;
  const type = formData.get("type") as string;

  const dateFrom = formData.get("dateFrom") as string;
  const dateTo = formData.get("dateTo") as string;

  const startTimeStr = formData.get("startTime") as string;
  const endTimeStr = formData.get("endTime") as string;

  const notifyBefore = formData.get("notifyBefore") as string;

  if (!title || !dateFrom || !startTimeStr) {
    return { success: false, error: "Chybí název nebo datum/čas události." };
  }

  // Validate notifyBefore if provided
  let notifyBeforeValue: number | null = null;
  if (notifyBefore) {
    const parsed = parseInt(notifyBefore, 10);
    if (isNaN(parsed) || parsed < 0) {
      return { success: false, error: "Neplatná hodnota pro upozornění." };
    }
    notifyBeforeValue = parsed;
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "Uživatel není přihlášen." };
  }

  const { data: couple } = await supabase
      .from("couples")
        .select("id")
        .eq("id", coupleId)
        .or(`user1_id.eq.${user?.id},user2_id.eq.${user?.id}`)
        .maybeSingle();

  if(!couple) return { success: false, error: "Nemáte oprávnění" }

  const startIso = dayjs.tz(`${dateFrom} ${startTimeStr}`, 'Europe/Prague').toISOString();
  
  let endIso = null;
  
  if (endTimeStr) {
      const endDateBase = dateTo || dateFrom; 
      endIso = dayjs.tz(`${endDateBase} ${endTimeStr}`, 'Europe/Prague').toISOString();
  } else if (dateTo && dateTo !== dateFrom) {
      endIso = dayjs.tz(`${dateTo} 00:00:00`, 'Europe/Prague').toISOString();
  }

  const { error } = await supabase.from("events").insert({
    title,
    location,
    start_time: startIso,
    end_time: endIso,
    couple_id: coupleId,
    created_by: user.id,
    type: type || 'other',
    notify_before: notifyBeforeValue,
    notification_sent: false
  });

  if (error) {
    console.error("createEvent error:", error);
    return {
      success: false,
      error: "Nepodařilo se uložit událost. Zkus to prosím znovu.",
    };
  }

  const fullName = user.user_metadata.full_name || "Partner";
  const dateDisplay = dateTo && dateTo !== dateFrom
    ? `${dateFrom} - ${dateTo}`
    : dateFrom;

  await notifyPartner({
    supabase,
    coupleId,
    userId: user.id,
    title: `Nová akce: ${title}`,
    message: `${fullName} přidal(a) novou událost. Kdy: ${dateDisplay} v ${startTimeStr}`,
    link: "/dashboard",
    type: "events",
  });

  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateEvent(eventId: string, formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Uživatel není přihlášen." };

  const title = formData.get("title") as string;
  const location = formData.get("location") as string;
  const type = formData.get("type") as string;
  const dateFrom = formData.get("dateFrom") as string;
  const dateTo = formData.get("dateTo") as string;
  const startTimeStr = formData.get("startTime") as string;
  const endTimeStr = formData.get("endTime") as string;
  const notifyBefore = formData.get("notifyBefore") as string;

  if (!title || !dateFrom || !startTimeStr) {
    return { success: false, error: "Chybí název nebo datum/čas události." };
  }

  // Validate notifyBefore if provided
  let notifyBeforeValue: number | null = null;
  if (notifyBefore) {
    const parsed = parseInt(notifyBefore, 10);
    if (isNaN(parsed) || parsed < 0) {
      return { success: false, error: "Neplatná hodnota pro upozornění." };
    }
    notifyBeforeValue = parsed;
  }

  const startIso = dayjs.tz(`${dateFrom} ${startTimeStr}`, 'Europe/Prague').toISOString();
  let endIso: string | null = null;
  if (endTimeStr) {
      endIso = dayjs.tz(`${dateTo || dateFrom} ${endTimeStr}`, "Europe/Prague").toISOString();
  } else if (dateTo && dateTo !== dateFrom) {
      endIso = dayjs.tz(`${dateTo} 00:00:00`, "Europe/Prague").toISOString();
  }

  const { error } = await supabase
      .from("events")
      .update({
          title,
          location: location || null,
          start_time: startIso,
          end_time: endIso,
          type: type || "other",
          notify_before: notifyBeforeValue,
          notification_sent: false
      })
      .eq("id", eventId);

  if (error) {
    console.error("updateEvent error:", error);
    return {
      success: false,
      error: "Nepodařilo se upravit událost. Zkus to prosím znovu.",
    };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteEvent(eventId: string): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { success: false, error: "Uživatel není přihlášen." };

  const { error } = await supabase.from("events").delete().eq("id", eventId);

  if (error) {
    console.error("deleteEvent error:", error);
    return {
      success: false,
      error: "Nepodařilo se smazat událost. Zkus to prosím znovu.",
    };
  }

  revalidatePath("/dashboard");
  return { success: true };
}
