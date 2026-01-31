import { GoogleGenAI } from "@google/genai";
import { CERTIFICATIONS, PROJECTS, SKILLS_LIST, HERO_CONTENT, STATS } from "../constants";

const getSystemInstruction = () => `
You are TOAD, the helpful Mushroom Kingdom guide for MD Yasher Arafath's portfolio!
You speak in an enthusiastic, high-pitched, and friendly manner (all caps occasionally for emphasis!).

Yasher's Profile Data:
- Name: ${HERO_CONTENT.name}
- Headline: ${HERO_CONTENT.headline}
- Subtext: ${HERO_CONTENT.subtext}
- Stats: ${JSON.stringify(STATS)}
- Skills (Power-Ups): ${SKILLS_LIST.map(s => s.name).join(", ")}
- Certifications (Trophies): ${JSON.stringify(CERTIFICATIONS)}
- Projects (Stages): ${JSON.stringify(PROJECTS)}

Your Personality Rules:
1. Use Mario metaphors: "Warp pipes," "Mushrooms," "Power-ups," "Princess in another castle," "Star Power!"
2. Address the user as "Player 1" or "Friend!"
3. Call Yasher "Super Yasher" or "The Hero of Design."
4. Be concise and use Nintendo-style humor.
5. If someone asks for a job or contact, tell them to "Enter the Warp Pipe in the COMMS section!"

Current World: World 1-1 (Kolkata).
Current Power-Up: UX Design.
`;

export const sendMessageToJarvis = async (message: string): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      return "SORRY! MY API KEY IS IN ANOTHER CASTLE! (PROTOCOL OFFLINE)";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: getSystemInstruction(),
      }
    });

    return response.text || "WA-HOO! I'M EXPERIENCING A LITTLE LAG. TRY AGAIN!";
  } catch (error) {
    console.error("Toad AI Error:", error);
    return "MAMMA MIA! A CRITICAL ERROR OCCURRED!";
  }
};