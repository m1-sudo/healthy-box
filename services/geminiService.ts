
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getMealRecommendation(goal: string, preferences: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `L'utilisateur a l'objectif suivant : "${goal}" et ces préférences alimentaires : "${preferences}". 
      Conseille-lui brièvement une de nos catégories (Box Énergie, Box Detox, ou Repas à la carte) et explique pourquoi en 2 phrases chaleureuses.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 150,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Nous vous recommandons notre Box Énergie pour faire le plein de vitalité !";
  }
}
