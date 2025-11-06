
// Enum to represent the possible moods detected by the AI.
export enum Mood {
  Positive = 'Positive',
  Neutral = 'Neutral',
  Negative = 'Negative',
  Unknown = 'Unknown',
}

// Interface to define the structure of a single journal entry.
export interface JournalEntry {
  id: string;
  text: string;
  mood: Mood;
  reflection: string;
  timestamp: Date;
}
