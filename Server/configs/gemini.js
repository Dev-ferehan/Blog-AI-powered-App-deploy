import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});
// The client gets the API key from the environment variable `GEMINI_API_KEY`.
async function main(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });
   return response.text
}

export default main