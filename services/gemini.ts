
import { GoogleGenAI } from "@google/genai";
import { EmotionType } from "../types";

export const generateCompanionResponse = async (emotion: EmotionType, text: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    You are a warm, empathetic AI companion for a mood reflection journal. 
    The user is feeling ${emotion.toUpperCase()} and has written: "${text}".
    
    Please provide a warm, empathetic 3-4 sentence response that:
    1. Validates their specific feelings without judgment.
    2. Offers 1-2 gentle, actionable, and low-pressure suggestions (like taking a deep breath, drinking tea, or stepping outside).
    3. Speaks directly to them using "you" and maintain a supportive, non-clinical tone.
    
    Do not use more than 4 sentences. Keep the tone very calming and gentle.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      },
    });

    return response.text?.trim() || "I'm here with you. Take a gentle breath and know that your feelings are valid.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I couldn't connect right now, but please know your reflection is valued and I'm glad you took the time to write today.";
  }
};
