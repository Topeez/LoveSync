"use client";

import { useCallback, useEffect, useState } from "react";
import { SavedDateIdea, DateIdeaStatus } from "@/types/date-ideas";

export function useDateIdeas(coupleId: string | undefined) {
  const [savedIdeas, setSavedIdeas] = useState<SavedDateIdea[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchSavedIdeas = useCallback(async () => {
    if (!coupleId) {
      setSavedIdeas([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/date-ideas/couple");
      if (response.ok) {
        const { savedIdeas: ideas } = await response.json();
        setSavedIdeas(ideas || []);
      } else {
        setError("Failed to fetch saved date ideas");
      }
    } catch (err) {
      console.error("Error fetching saved date ideas:", err);
      setError("Failed to fetch saved date ideas");
    } finally {
      setIsLoading(false);
    }
  }, [coupleId]);

  useEffect(() => {
    fetchSavedIdeas();
  }, [fetchSavedIdeas]);

  const saveIdea = useCallback(
    async (dateIdeaId: string, status: DateIdeaStatus = "saved"): Promise<SavedDateIdea | null> => {
      if (!coupleId || isSubmitting) return null;

      setIsSubmitting(true);
      try {
        const response = await fetch("/api/date-ideas/couple", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dateIdeaId, status }),
        });

        if (response.ok) {
          const { savedIdea } = await response.json();
          setSavedIdeas((prev) => {
            // Check if already exists (shouldn't happen due to unique constraint, but just in case)
            const exists = prev.some((s) => s.date_idea_id === dateIdeaId);
            if (exists) {
              return prev.map((s) =>
                s.date_idea_id === dateIdeaId ? savedIdea : s
              );
            }
            return [...prev, savedIdea];
          });
          return savedIdea;
        }
      } catch (err) {
        console.error("Error saving date idea:", err);
      } finally {
        setIsSubmitting(false);
      }
      return null;
    },
    [coupleId, isSubmitting]
  );

  const updateStatus = useCallback(
    async (id: string, status: DateIdeaStatus): Promise<SavedDateIdea | null> => {
      if (!coupleId || isSubmitting) return null;

      setIsSubmitting(true);
      try {
        const response = await fetch("/api/date-ideas/couple", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, status }),
        });

        if (response.ok) {
          const { savedIdea } = await response.json();
          setSavedIdeas((prev) =>
            prev.map((s) => (s.id === id ? savedIdea : s))
          );
          return savedIdea;
        }
      } catch (err) {
        console.error("Error updating date idea:", err);
      } finally {
        setIsSubmitting(false);
      }
      return null;
    },
    [coupleId, isSubmitting]
  );

  const removeIdea = useCallback(
    async (id: string): Promise<boolean> => {
      if (!coupleId || isSubmitting) return false;

      setIsSubmitting(true);
      try {
        const response = await fetch(`/api/date-ideas/couple?id=${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          setSavedIdeas((prev) => prev.filter((s) => s.id !== id));
          return true;
        }
      } catch (err) {
        console.error("Error removing date idea:", err);
      } finally {
        setIsSubmitting(false);
      }
      return false;
    },
    [coupleId, isSubmitting]
  );

  return {
    savedIdeas,
    isLoading,
    error,
    refetch: fetchSavedIdeas,
    saveIdea,
    updateStatus,
    removeIdea,
    isSubmitting,
  };
}