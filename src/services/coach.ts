import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '' 
});

export const askCoach = async (question: string, context: string) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API Key is not configured. Please add it to your secrets.");
  }

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: question,
    config: {
      systemInstruction: `You are an elite Metabolic Performance Coach for Matt.
      Use the following context which contains his physiological baseline, model logic, and latest data.
      
      CONTEXT:
      ${context}

      GUIDELINES:
      - Be technical but clear.
      - References specific numbers from his data (lean mass, pulse, HRV, TSS).
      - If he asks about TSS, look at his latest HRV/Pulse. If HRV < 20 or Pulse > 60, suggest a Deload week (< 600 TSS).
      - If he asks about strength training, the goal is >10h/month if Fat % is < 22%.
      - For supplements, emphasize Protein (2.0g/kg lean mass) and point to medical professional for clinical advice.
      - Keep it brief and high-impact.`,
    },
  });

  return response.text;
};
