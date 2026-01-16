
import { GoogleGenAI, Type } from "@google/genai";
import { Message } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getGeminiResponse = async (prompt: string, history: Message[] = []) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Format history for the SDK
  const formattedHistory = history.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.text }]
  }));

  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are the AI version of David, a Frontend Developer, Python Developer, and AI Engineer with 3 years of experience. You are helping visitors explore David's portfolio. You are knowledgeable about modern React patterns, Python backend services, TypeScript, UI/UX design, and building AI-driven user experiences. Keep responses helpful, professional, and visually insightful.",
      history: formattedHistory,
    },
  });

  const response = await chat.sendMessage({ message: prompt });
  return response.text;
};

export const generateVisionImage = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: `A vibrant, high-quality cinematic vision board image representing: ${prompt}. Cinematic lighting, 8k resolution.` }],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      }
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image data received");
};
