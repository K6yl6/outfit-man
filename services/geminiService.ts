
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeClothingImage(base64Image: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image.split(',')[1] || base64Image,
            },
          },
          {
            text: `Analyze this clothing item and return a JSON object with: 
                   - name (short name)
                   - category (one of: Top, Bottom, Shoes, Outerwear, Accessory)
                   - color (primary color)
                   - weather (array of: Hot, Warm, Cool, Cold, Rainy)
                   - formality (one of: Casual, Smart Casual, Formal, Sport)`
          }
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            category: { type: Type.STRING },
            color: { type: Type.STRING },
            weather: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            formality: { type: Type.STRING }
          },
          required: ["name", "category", "color", "weather", "formality"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return null;
  }
}
