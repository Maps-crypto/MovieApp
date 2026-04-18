import { GoogleGenAI, Type } from "@google/genai";
import { Movie } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const MOVIE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    movies: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          overview: { type: Type.STRING },
          genres: { type: Type.ARRAY, items: { type: Type.STRING } },
          releaseDate: { type: Type.STRING },
          voteAverage: { type: Type.NUMBER }
        },
        required: ["title", "overview", "genres"]
      }
    },
    explanation: { type: Type.STRING }
  },
  required: ["movies", "explanation"]
};

export async function getMovieRecommendations(preferences: string[], watchlist: string[]): Promise<any> {
  try {
    const prompt = `Suggest 5 movies based on these preferences: ${preferences.join(", ")}. 
    Note that the user has already watched or is interested in: ${watchlist.join(", ")}. 
    Provide diverse options and a brief explanation for why these were picked.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: MOVIE_SCHEMA as any
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini recommendation error:", error);
    return { movies: [], explanation: "Unable to load recommendations at this time." };
  }
}

export async function assistantChat(message: string, history: any[], context: string): Promise<string> {
  try {
    const systemInstruction = `You are CineBot, the ultimate AI movie assistant for CineSphere. 
    You are witty, cinematic, and incredibly knowledgeable about films. 
    You have access to the following user context: ${context}.
    Your goal is to help users find movies, explain film concepts, or just chat about cinema in a fun, "Dark Luxury" style. 
    Keep responses concise but engaging.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        systemInstruction
      }
    });

    return response.text || "I'm having a hard time focusing on the script right now. Try again?";
  } catch (error) {
    console.error("Gemini chat error:", error);
    return "The projector seems to have jammed. (API Error)";
  }
}
