import { createAdminClient } from "@/utils/supabase/admin";
import { sendNotificationToUser } from "@/app/actions/push";
import { NextResponse } from "next/server";
import dayjs from "dayjs";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  const now = dayjs();

  const results = {
    anniversaries: { checked: 0, created: 0, notified: 0 },
    birthdays: { checked: 0, created: 0, notified: 0 },
  };

  try {
    // 1. Check for upcoming anniversaries
    const { data: couples, error: couplesError } = await supabase
      .from("couples")
      .select("id, user1_id, user2_id, relationship_start")
      .not("relationship_start", "is", null);

    if (couplesError) {
      console.error("Error fetching couples:", couplesError);
      return NextResponse.json({ error: "DB error" }, { status: 500 });
    }

    for (const couple of couples || []) {
      if (!couple.relationship_start) continue;

      results.anniversaries.checked++;

      const relationshipStart = dayjs(couple.relationship_start);
      const thisYearAnniversary = relationshipStart.year(now.year());
      const nextYearAnniversary = relationshipStart.year(now.year() + 1);

      // Check if anniversary is today, tomorrow, in 3 days, or in 7 days
      const anniversaryDates = [thisYearAnniversary, nextYearAnniversary];
      const upcomingAnniversary = anniversaryDates.find((ann) => {
        const diff = ann.diff(now, "day");
        return diff >= 0 && diff <= 7;
      });

      if (upcomingAnniversary) {
        const daysUntil = upcomingAnniversary.diff(now, "day");
        const yearsTogether = upcomingAnniversary.year() - relationshipStart.year();

        // Create event for anniversary
        const { data: existingEvent } = await supabase
          .from("events")
          .select("id")
          .eq("couple_id", couple.id)
          .eq("type", "anniversary")
          .eq("start_time", upcomingAnniversary.format("YYYY-MM-DD"))
          .maybeSingle();

        if (!existingEvent) {
          const { error: eventError } = await supabase.from("events").insert({
            title: `${yearsTogether}. výročí vztahu`,
            description: `Spojení od ${relationshipStart.format("DD.MM.YYYY")}`,
            start_time: upcomingAnniversary.format("YYYY-MM-DD"),
            end_time: upcomingAnniversary.format("YYYY-MM-DD"),
            couple_id: couple.id,
            type: "anniversary",
            is_birthday: false,
            notify_before: 1440, // 1 day before
            notification_sent: false,
          });

          if (!eventError) {
            results.anniversaries.created++;
          }
        }

        // Send notifications to both partners
        const userIds = [couple.user1_id, couple.user2_id].filter(Boolean);
        const message = daysUntil === 0
          ? "Dnes je vaše výročí! 🎉"
          : `Vaše ${yearsTogether}. výročí je za ${daysUntil} ${daysUntil === 1 ? "den" : "dny"}!`;

        await Promise.all(
          userIds.map((userId) =>
            sendNotificationToUser(
              userId,
              "Výročí vztahu",
              message,
              "/dashboard",
              "anniversary",
            ).catch((e) => console.error("Push error:", e)),
          ),
        );

        results.anniversaries.notified++;
      }
    }

    // 2. Check for upcoming birthdays
    const { data: profiles, error: profilesError } = await supabase
      .from("profiles")
      .select("id, full_name, birth_date")
      .not("birth_date", "is", null);

    if (profilesError) {
      console.error("Error fetching profiles:", profilesError);
    } else {
      // Get couples to know which users are paired
      const { data: allCouples } = await supabase
        .from("couples")
        .select("id, user1_id, user2_id")
        .not("user2_id", "is", null);

      const coupleMap = new Map<string, string>();
      for (const c of allCouples || []) {
        coupleMap.set(c.user1_id, c.id);
        coupleMap.set(c.user2_id, c.id);
      }

      for (const profile of profiles || []) {
        if (!profile.birth_date) continue;

        const coupleId = coupleMap.get(profile.id);
        if (!coupleId) continue; // Only notify if user is in a couple

        results.birthdays.checked++;

        const birthDate = dayjs(profile.birth_date);
        const thisYearBirthday = birthDate.year(now.year());
        const nextYearBirthday = birthDate.year(now.year() + 1);

        const birthdayDates = [thisYearBirthday, nextYearBirthday];
        const upcomingBirthday = birthdayDates.find((bd) => {
          const diff = bd.diff(now, "day");
          return diff >= 0 && diff <= 7;
        });

        if (upcomingBirthday) {
          const daysUntil = upcomingBirthday.diff(now, "day");
          const age = upcomingBirthday.year() - birthDate.year();

          // Create event for birthday
          const { data: existingEvent } = await supabase
            .from("events")
            .select("id")
            .eq("couple_id", coupleId)
            .eq("type", "birthday")
            .eq("start_time", upcomingBirthday.format("YYYY-MM-DD"))
            .maybeSingle();

          if (!existingEvent) {
            const { error: eventError } = await supabase.from("events").insert({
              title: `Narozeniny: ${profile.full_name || "Partner"}`,
              description: `${age}. narozeniny (${birthDate.format("DD.MM.YYYY")})`,
              start_time: upcomingBirthday.format("YYYY-MM-DD"),
              end_time: upcomingBirthday.format("YYYY-MM-DD"),
              couple_id: coupleId,
              type: "birthday",
              is_birthday: true,
              notify_before: 1440, // 1 day before
              notification_sent: false,
            });

            if (!eventError) {
              results.birthdays.created++;
            }
          }

          // Send notification to the PARTNER (not the birthday person)
          const { data: couple } = await supabase
            .from("couples")
            .select("user1_id, user2_id")
            .eq("id", coupleId)
            .single();

          if (couple) {
            const partnerId = couple.user1_id === profile.id ? couple.user2_id : couple.user1_id;

            const message = daysUntil === 0
              ? `Dnes má ${profile.full_name || "partner/ka"} narozeniny! 🎂`
              : `${profile.full_name || "Partner/ka"} má za ${daysUntil} ${daysUntil === 1 ? "den" : "dny"} narozeniny (bude jí/emu ${age} let)!`;

            await sendNotificationToUser(
              partnerId,
              "Narozeniny partnera",
              message,
              "/dashboard",
              "birthday",
            ).catch((e) => console.error("Push error:", e));

            results.birthdays.notified++;
          }
        }
      }
    }

    return NextResponse.json({
      success: true,
      results,
    });
  } catch (error) {
    console.error("Anniversary/birthday cron error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}