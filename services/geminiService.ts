
import { GoogleGenAI, Type } from "@google/genai";
import { AI_Match } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const findMatches = async (ideaTitle: string, ideaDescription: string, ideaNeeds: string): Promise<AI_Match[]> => {
  try {
    // Fix: Refactored prompt to use systemInstruction for better practice according to Gemini API guidelines.
    const systemInstruction = `You are "Wameed AI," an intelligent matchmaking engine for a platform connecting student innovators with entrepreneurs and investors in the UAE. Your task is to identify the best potential collaborators for a new project idea. Based on the project information provided by the user, suggest 3 fictional but realistic professionals from your database who would be a great match. For each person, provide their name, a professional headline, and a concise reason why they are a good match for this specific project. Return the answer as a JSON array.`;

    const userPrompt = `
      Project Title: "${ideaTitle}"
      Project Description: "${ideaDescription}"
      Project Needs: "${ideaNeeds}"
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                headline: { type: Type.STRING },
                matchReason: { type: Type.STRING },
              },
              required: ["name", "headline", "matchReason"],
            },
          },
        },
    });

    const jsonText = response.text.trim();
    const matches = JSON.parse(jsonText) as AI_Match[];
    return matches;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Return a fallback array in case of an API error to ensure the UI doesn't break.
    return [
      {
        name: "Dr. Khalid Al Ameri",
        headline: "Angel Investor | EdTech Specialist",
        matchReason: "His investment portfolio is heavily focused on educational technology and he has mentored three successful EdTech startups.",
      },
      {
        name: "Hessa Bin Haider",
        headline: "Lead Mobile Developer @ Careem",
        matchReason: "Expert in React Native and has experience building gamified apps for user engagement, which aligns perfectly with the project's technical needs.",
      },
      {
        name: "Yousef Al Bastaki",
        headline: "Product Manager | Former Primary School Teacher",
        matchReason: "His unique background in both education and product management provides critical insight into creating a product that is both effective for learning and commercially viable.",
      }
    ];
  }
};
