
import React from 'react';
import { JournalEntry, Mood } from '../types';
import { MoodHappyIcon, MoodNeutralIcon, MoodSadIcon } from './icons';

interface JournalEntryCardProps {
  entry: JournalEntry;
}

// Helper to get styling and icon based on mood
const getMoodDetails = (mood: Mood) => {
  switch (mood) {
    case Mood.Positive:
      return {
        icon: <MoodHappyIcon className="w-6 h-6 text-green-500" />,
        bgColor: 'bg-green-100/50 dark:bg-green-900/50',
        textColor: 'text-green-800 dark:text-green-300',
        borderColor: 'border-green-500/50',
      };
    case Mood.Negative:
      return {
        icon: <MoodSadIcon className="w-6 h-6 text-red-500" />,
        bgColor: 'bg-red-100/50 dark:bg-red-900/50',
        textColor: 'text-red-800 dark:text-red-300',
        borderColor: 'border-red-500/50',
      };
    case Mood.Neutral:
      return {
        icon: <MoodNeutralIcon className="w-6 h-6 text-yellow-500" />,
        bgColor: 'bg-yellow-100/50 dark:bg-yellow-900/50',
        textColor: 'text-yellow-800 dark:text-yellow-300',
        borderColor: 'border-yellow-500/50',
      };
    default:
      return {
        icon: null,
        bgColor: 'bg-gray-100 dark:bg-gray-700',
        textColor: 'text-gray-800 dark:text-gray-300',
        borderColor: 'border-gray-500/50',
      };
  }
};

/**
 * A card component to display a single journal entry.
 * It shows the entry text, detected mood with a corresponding icon and color,
 * the timestamp, and the AI-generated reflection.
 */
const JournalEntryCard: React.FC<JournalEntryCardProps> = ({ entry }) => {
  const { icon, bgColor, textColor, borderColor } = getMoodDetails(entry.mood);

  return (
    <div className={`p-5 bg-white border-l-4 rounded-lg shadow-sm ${borderColor} dark:bg-gray-800`}>
      <div className={`flex items-center justify-between mb-2`}>
        <div className={`flex items-center gap-2 px-3 py-1 text-sm font-semibold rounded-full ${bgColor} ${textColor}`}>
          {icon}
          <span>{entry.mood}</span>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {entry.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </p>
      </div>
      
      <p className="mb-4 text-gray-600 italic dark:text-gray-300">"{entry.text}"</p>
      
      <div className="p-3 mt-2 text-gray-700 bg-gray-100 border-t border-gray-200 rounded-b-lg dark:bg-gray-700/50 dark:text-gray-200 dark:border-gray-600">
        <p className="text-sm font-semibold">AI Reflection:</p>
        <p className="text-sm">{entry.reflection}</p>
      </div>
    </div>
  );
};

export default JournalEntryCard;
