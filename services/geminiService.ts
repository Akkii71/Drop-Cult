
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIStylingAdvice = async (userMood: string, inventory: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is feeling: ${userMood}. Available items: ${inventory}. Suggest a complete 'Drop Cult' outfit. Keep it edgy, Gen-Z streetwear vibe.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            outfitName: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            suggestedItems: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["outfitName", "reasoning", "suggestedItems"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Stylist Error:", error);
    return null;
  }
};
