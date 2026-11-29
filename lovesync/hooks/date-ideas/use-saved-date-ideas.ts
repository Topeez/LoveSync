"use client";

import { useState, useEffect } from "react";
import { SavedDateIdea } from "@/types/date-ideas";

export function useSavedDateIdeas(coupleId: string | undefined) {
  const [savedIdeas, setSavedIdeas] = useState<SavedDateIdea[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!coupleId) {
      setSavedIdeas([]);
      setIsLoading(false);
      return;
    }

    const fetchSavedIdeas = async () => {
      setIsLoading(true);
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
    };

    fetchSavedIdeas();
  }, [coupleId]);

  const refresh = async () => {
    if (!coupleId) return;
    try {
      const response = await fetch("/api/date-ideas/couple");
      if (response.ok) {
        const { savedIdeas: ideas } = await response.json();
        setSavedIdeas(ideas || []);
      }
    } catch (err) {
      console.error("Error refreshing saved date ideas:", err);
    }
  };

  return { savedIdeas, isLoading, error, refresh };
}