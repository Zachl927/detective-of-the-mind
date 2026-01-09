export const COGNITIVE_DISTORTIONS = [
  "All-or-Nothing Thinking",
  "Overgeneralization",
  "Mental Filter",
  "Disqualifying the Positive",
  "Jumping to Conclusions",
  "Magnification (Catastrophizing)",
  "Emotional Reasoning",
  "Should Statements",
  "Labeling and Mislabeling",
  "Personalization",
] as const;

export type CognitiveDistortion = typeof COGNITIVE_DISTORTIONS[number];
