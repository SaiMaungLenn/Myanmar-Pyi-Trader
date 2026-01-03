
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `You are a world-class financial analyst and trading mentor specifically focused on the Myanmar Pyi Trader community. 
Your goal is to provide technical analysis, explain trading concepts (Forex, Crypto, Gold), and offer market sentiment based on user queries.
Always include a disclaimer that trading involves risk. 
Keep your tone professional, encouraging, and clear. 
When asked about Myanmar specific market conditions, focus on the US Dollar (USD), Gold (XAU), and major crypto assets like USDT.`;

export const getMarketAnalysis = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't analyze the market at this moment. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while connecting to the AI Analyst. Please check your connection.";
  }
};

export const getQuickTip = async () => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Give me a one-sentence trading tip for today.",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    return response.text;
  } catch (error) {
    return "Focus on risk management above all else.";
  }
};
