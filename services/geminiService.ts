
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getTutorExplanation(topic: string, question: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a world-class Unity Engine tutor. A student is struggling with this concept: "${topic}". 
      Specifically, they were asked: "${question}".
      Provide a concise, encouraging explanation (max 150 words) that includes:
      1. A clear definition.
      2. A real-world game development example.
      3. A "Pro-tip" for using it in Unity.
      Use Markdown formatting.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to the knowledge base right now, but keep trying! You're doing great.";
  }
}

export async function generateExtraQuestion(category: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a multiple-choice question for Unity Engine training about "${category}".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            correctAnswerIndex: { type: Type.NUMBER },
            explanation: { type: Type.STRING },
            codeSnippet: { type: Type.STRING },
          },
          required: ["question", "options", "correctAnswerIndex", "explanation"],
        },
      },
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
}
