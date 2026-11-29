import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";
import { z } from "zod";

const SaveDateIdeaSchema = z.object({
  dateIdeaId: z.string().min(1),
  status: z.enum(["saved", "planned", "done", "dismissed"]).default("saved"),
  plannedDate: z.string().optional(),
  notes: z.string().optional(),
});

const UpdateDateIdeaSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["saved", "planned", "done", "dismissed"]).optional(),
  plannedDate: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
});

// GET - Get couple's saved date ideas
export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get couple ID
  const { data: couple } = await supabase
    .from("couples")
    .select("id")
    .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
    .not("user2_id", "is", null)
    .maybeSingle();

  if (!couple) {
    return NextResponse.json({ error: "No active couple" }, { status: 404 });
  }

  const { data: savedIdeas, error } = await supabase
    .from("couple_date_ideas")
    .select("*")
    .eq("couple_id", couple.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching saved date ideas:", error);
    return NextResponse.json({ error: "Failed to fetch date ideas" }, { status: 500 });
  }

  return NextResponse.json({ savedIdeas: savedIdeas || [] });
}

// POST - Save a new date idea for the couple
export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const validated = SaveDateIdeaSchema.safeParse(body);

  if (!validated.success) {
    return NextResponse.json({ error: "Invalid data", details: validated.error.flatten() }, { status: 400 });
  }

  // Get couple ID
  const { data: couple } = await supabase
    .from("couples")
    .select("id")
    .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
    .not("user2_id", "is", null)
    .maybeSingle();

  if (!couple) {
    return NextResponse.json({ error: "No active couple" }, { status: 404 });
  }

  // Check if already saved
  const { data: existing } = await supabase
    .from("couple_date_ideas")
    .select("id")
    .eq("couple_id", couple.id)
    .eq("date_idea_id", validated.data.dateIdeaId)
    .maybeSingle();

  if (existing) {
    // Update existing
    const { data: updated, error } = await supabase
      .from("couple_date_ideas")
      .update({
        status: validated.data.status,
        planned_date: validated.data.plannedDate || null,
        notes: validated.data.notes || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating date idea:", error);
      return NextResponse.json({ error: "Failed to update date idea" }, { status: 500 });
    }

    return NextResponse.json({ savedIdea: updated });
  }

  // Insert new
  const { data: savedIdea, error } = await supabase
    .from("couple_date_ideas")
    .insert({
      couple_id: couple.id,
      date_idea_id: validated.data.dateIdeaId,
      status: validated.data.status,
      planned_date: validated.data.plannedDate || null,
      notes: validated.data.notes || null,
    })
    .select()
    .single();

  if (error) {
    console.error("Error saving date idea:", error);
    return NextResponse.json({ error: "Failed to save date idea" }, { status: 500 });
  }

  return NextResponse.json({ savedIdea }, { status: 201 });
}

// PATCH - Update a saved date idea
export async function PATCH(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const validated = UpdateDateIdeaSchema.safeParse(body);

  if (!validated.success) {
    return NextResponse.json({ error: "Invalid data", details: validated.error.flatten() }, { status: 400 });
  }

  // Verify ownership
  const { data: couple } = await supabase
    .from("couples")
    .select("id")
    .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
    .not("user2_id", "is", null)
    .maybeSingle();

  if (!couple) {
    return NextResponse.json({ error: "No active couple" }, { status: 404 });
  }

  const { data: existing } = await supabase
    .from("couple_date_ideas")
    .select("id")
    .eq("id", validated.data.id)
    .eq("couple_id", couple.id)
    .maybeSingle();

  if (!existing) {
    return NextResponse.json({ error: "Date idea not found" }, { status: 404 });
  }

  const updateData: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };

  if (validated.data.status !== undefined) updateData.status = validated.data.status;
  if (validated.data.plannedDate !== undefined) updateData.planned_date = validated.data.plannedDate;
  if (validated.data.notes !== undefined) updateData.notes = validated.data.notes;

  const { data: updated, error } = await supabase
    .from("couple_date_ideas")
    .update(updateData)
    .eq("id", validated.data.id)
    .select()
    .single();

  if (error) {
    console.error("Error updating date idea:", error);
    return NextResponse.json({ error: "Failed to update date idea" }, { status: 500 });
  }

  return NextResponse.json({ savedIdea: updated });
}

// DELETE - Remove a saved date idea
export async function DELETE(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Missing ID" }, { status: 400 });
  }

  // Verify ownership
  const { data: couple } = await supabase
    .from("couples")
    .select("id")
    .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
    .not("user2_id", "is", null)
    .maybeSingle();

  if (!couple) {
    return NextResponse.json({ error: "No active couple" }, { status: 404 });
  }

  const { error } = await supabase
    .from("couple_date_ideas")
    .delete()
    .eq("id", id)
    .eq("couple_id", couple.id);

  if (error) {
    console.error("Error deleting date idea:", error);
    return NextResponse.json({ error: "Failed to delete date idea" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}