"use client";

import { useEffect, useState } from "react";

export type RiskProfile = "Conservative" | "Balanced" | "Aggressive";

const STORAGE_KEY = "finaware:risk-profile";

export function useRiskProfile() {
  const [profile, setProfile] = useState<RiskProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setProfile(saved as RiskProfile);
      }
    } catch (error) {
      console.warn("Unable to read risk profile", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = (value: RiskProfile) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
      setProfile(value);
    } catch (error) {
      console.warn("Unable to save risk profile", error);
    }
  };

  const resetProfile = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setProfile(null);
  };

  return { profile, updateProfile, resetProfile, loading };
}

