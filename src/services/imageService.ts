import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateServiceImage(serviceTitle: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `A professional, high-quality, cinematic photograph of ${serviceTitle} in the renewable energy sector. Clean, modern, and industrial aesthetic. Solar panels, engineering excellence, sustainable energy.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        return `data:image/png;base64,${base64EncodeString}`;
      }
    }
    
    // Fallback to a relevant unsplash image if generation fails
    return `https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800`;
  } catch (error: any) {
    if (error?.status === 429 || error?.message?.includes('429')) {
      console.warn(`Rate limit exceeded for image generation (${serviceTitle}). Using fallback image.`);
    } else {
      console.error("Error generating image:", error);
    }
    return `https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800`;
  }
}
