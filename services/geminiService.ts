
import { GoogleGenAI, Type } from "@google/genai";
import { Mood } from '../types';

// Ensure the API key is available from environment variables.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

// Initialize the GoogleGenAI client with the API key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Analyzes the sentiment of a given text using the Gemini API.
 * It requests a structured JSON output to ensure reliable parsing.
 * @param text - The journal entry text to analyze.
 * @returns A promise that resolves to a Mood enum value (Positive, Neutral, or Negative).
 */
export const analyzeMood = async (text: string): Promise<Mood> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the sentiment of the following journal entry and classify it as "Positive", "Neutral", or "Negative". Entry: "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mood: {
              type: Type.STRING,
              description: 'The detected sentiment: "Positive", "Neutral", or "Negative".'
            },
          },
          required: ['mood'],
        },
      },
    });

    const responseText = response.text.trim();
    const result = JSON.parse(responseText);
    const mood = result.mood;

    // Validate the parsed mood against our Mood enum
    if (Object.values(Mood).includes(mood as Mood)) {
      return mood as Mood;
    }

    console.warn(`Unexpected mood value received: ${mood}`);
    return Mood.Unknown;

  } catch (error) {
    console.error("Error in analyzeMood:", error);
    throw new Error("Failed to analyze mood with Gemini API.");
  }
};

/**
 * Generates a short, encouraging reflection or affirmation based on a given mood.
 * @param mood - The mood to generate a reflection for.
 * @returns A promise that resolves to a string containing the reflection.
 */
export const generateReflection = async (mood: Mood): Promise<string> => {
  const prompt = `Write a short, soothing, and encouraging one-sentence reflection or affirmation for someone who is feeling ${mood.toLowerCase()}.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    return response.text.trim();

  } catch (error) {
    console.error("Error in generateReflection:", error);
    // Provide a fallback reflection in case of an API error
    return "Take a deep breath. Every moment is a new beginning.";
  }
};
