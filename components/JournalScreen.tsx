
import React, { useState, useCallback } from 'react';
import { JournalEntry, Mood } from '../types';
import { analyzeMood, generateReflection } from '../services/geminiService';
import JournalEntryCard from './JournalEntryCard';
import { LoadingSpinner } from './icons';

/**
 * The main screen where users can write journal entries and view their history.
 * It manages the state for journal entries, loading status, and user input.
 */
const JournalScreen: React.FC = () => {
  // State for the current text being typed in the textarea
  const [journalText, setJournalText] = useState('');
  // State to hold the list of all journal entries
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  // State to manage the loading status during API calls
  const [isLoading, setIsLoading] = useState(false);
  // State to hold any potential error messages
  const [error, setError] = useState<string | null>(null);

  /**
   * Handles the entire process of analyzing mood and generating a reflection.
   * This function is memoized with useCallback to prevent unnecessary re-renders.
   */
  const handleAnalyzeMood = useCallback(async () => {
    if (!journalText.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      // Step 1: Call the Gemini service to analyze the mood of the text
      const mood = await analyzeMood(journalText);
      
      // Step 2: Call the Gemini service to generate a reflection based on the detected mood
      const reflection = await generateReflection(mood);
      
      // Step 3: Create a new journal entry object
      const newEntry: JournalEntry = {
        id: new Date().toISOString(),
        text: journalText,
        mood,
        reflection,
        timestamp: new Date(),
      };

      // Step 4: Update the entries list, adding the new entry to the top
      setEntries(prevEntries => [newEntry, ...prevEntries]);
      
      // Step 5: Clear the input textarea
      setJournalText('');

    } catch (err) {
      console.error("Error analyzing mood:", err);
      setError("Sorry, I couldn't analyze your mood. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [journalText]);

  return (
    <div className="container p-4 mx-auto md:p-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 md:text-5xl dark:text-white">AI Mood Journal</h1>
        <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">Reflect, Understand, and Grow.</p>
      </header>
      
      <main className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Left Section: New Journal Entry */}
        <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-md lg:col-span-2 dark:bg-gray-800 dark:border-gray-700">
          <h2 className="mb-4 text-2xl font-semibold text-gray-700 dark:text-gray-200">How are you feeling today?</h2>
          <textarea
            value={journalText}
            onChange={(e) => setJournalText(e.target.value)}
            placeholder="Write about your day, your thoughts, or anything on your mind..."
            className="w-full h-48 p-3 text-gray-800 bg-gray-100 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:placeholder-gray-400"
            disabled={isLoading}
          />
          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
          <button
            onClick={handleAnalyzeMood}
            disabled={isLoading || !journalText.trim()}
            className="flex items-center justify-center w-full px-4 py-3 mt-4 font-bold text-white transition-all duration-300 bg-purple-600 rounded-md hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed dark:disabled:bg-gray-600"
          >
            {isLoading ? <LoadingSpinner /> : 'Analyze Mood & Save Entry'}
          </button>
        </div>

        {/* Right Section: Dashboard / Recent Entries */}
        <div className="lg:col-span-3">
          <h2 className="mb-4 text-2xl font-semibold text-gray-700 dark:text-gray-200">Your Recent Reflections</h2>
          {entries.length === 0 ? (
            <div className="flex items-center justify-center h-48 p-6 text-center bg-white border-2 border-dashed rounded-lg border-gray-300/80 dark:bg-gray-800 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">Your journal entries will appear here once you save them.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* We only display the last 3 entries for a clean dashboard */}
              {entries.slice(0, 3).map(entry => (
                <JournalEntryCard key={entry.id} entry={entry} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default JournalScreen;
