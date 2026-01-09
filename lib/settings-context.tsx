"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type AIMode = "gentle" | "stoic" | "debugger";

interface SettingsContextType {
  aiMode: AIMode;
  setAIMode: (mode: AIMode) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined
);

const AI_MODE_KEY = "detective-ai-mode";
const DEFAULT_AI_MODE: AIMode = "debugger";

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [aiMode, setAIModeState] = useState<AIMode>(DEFAULT_AI_MODE);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(AI_MODE_KEY) as AIMode | null;
    if (stored && ["gentle", "stoic", "debugger"].includes(stored)) {
      setAIModeState(stored);
    }
  }, []);

  const setAIMode = (mode: AIMode) => {
    setAIModeState(mode);
    localStorage.setItem(AI_MODE_KEY, mode);
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <SettingsContext.Provider
        value={{ aiMode: DEFAULT_AI_MODE, setAIMode: () => {} }}
      >
        {children}
      </SettingsContext.Provider>
    );
  }

  return (
    <SettingsContext.Provider value={{ aiMode, setAIMode }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}

export const AI_MODES = {
  gentle: {
    label: "Compassionate Guide",
    description: "Traditional, empathetic validation with gentle investigation",
    icon: "💚",
  },
  stoic: {
    label: "Stoic Philosopher",
    description: "Focus on control, virtue, and perception from ancient wisdom",
    icon: "🏛️",
  },
  debugger: {
    label: "The Logic Debugger",
    description: "Analytical, direct—treating thoughts like code bugs",
    icon: "🔧",
  },
} as const;
