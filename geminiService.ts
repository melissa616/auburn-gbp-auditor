import { GoogleGenAI } from "@google/genai";
import { AuditResult, BusinessQuery, GroundingChunk } from "../types";

const AUBURN_LAT = 38.8966;
const AUBURN_LON = -121.0769;

export const generateBusinessAudit = async (query: BusinessQuery): Promise<AuditResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Act as a leading Local SEO Expert and Google Business Profile (GBP) Auditor for Auburn, CA.
    
    Audit Target: "${query.name}" at "${query.address}".

    Context: 
    Auburn is a critical gateway to Lake Tahoe. Businesses need to capture:
    1. Local Auburn residents.
    2. I-80 Travelers (Skiers, Holiday traffic) looking for quick stops (coffee, food, gifts, chains, restrooms).

    Your Goal: 
    Create a "Hold-My-Hand" Action Plan for a business owner who has zero tech skills. They need simple, step-by-step instructions.
    
    Output Format (Markdown):

    ## 1. 🚦 Snapshot Status
    - **Found on Maps**: (Yes/No - Is it claimed?)
    - **First Impression**: (What a driver sees in 3 seconds. Good cover photo? Open hours visible?)
    - **Rating Check**: (Stars and recency of reviews).

    ## 2. 🛠️ The "Do This Today" List (Beginner)
    *Strict Constraint: Provide 3-4 distinct, dead-simple steps.*
    - Step 1: [Action] (e.g., "Open Google Maps app, tap your profile picture").
    - Step 2: [Action] (e.g., "Tap 'Add Photo' and upload a picture of your holiday menu").
    - Step 3: [Action] (e.g., "Update your description to say 'Located just off I-80'").

    ## 3. ❄️ Tahoe Traffic Strategy (I-80)
    *How to stop the cars driving to Tahoe.*
    - **Keywords to Add**: List 3-5 keywords to put in the "Description" or "Services" (e.g., "Clean Restrooms", "Best Coffee off I-80", "Snow Chain Install", "Quick Lunch").
    - **Q&A Strategy**: Suggest a specific Q&A pair they should add (e.g., "Q: Do you have parking for trailers? A: Yes...").

    ## 4. 🌟 Advanced Tactics (Bonus)
    *Only if they are already doing well (4.5+ stars).*
    - Creative ideas like "Google Posts for Flash Sales during Chain Control" or "Partner with nearby gas stations".

    Tone: Empathetic, clear, directive (tell them exactly what to do), and encouraging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [
          { googleSearch: {} },
          { googleMaps: {} }
        ],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: AUBURN_LAT,
              longitude: AUBURN_LON
            }
          }
        },
        systemInstruction: "You are a friendly local expert helper for small businesses in Auburn California.",
      },
    });

    const text = response.text || "No analysis could be generated. Please try again.";
    
    // Safely extract grounding chunks if they exist
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return {
      rawMarkdown: text,
      sources: chunks as GroundingChunk[]
    };

  } catch (error) {
    console.error("Audit generation failed:", error);
    throw error;
  }
};