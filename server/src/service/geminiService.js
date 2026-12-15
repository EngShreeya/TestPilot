import {GoogleGenAI} from "@google/genai";
export const  client =new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const testGeminiConnection=async()=>{
console.log("Sending request to Gemini...");

    const response = await client.interactions.create({
        model: "gemini-3.8-flash",
        input: "say hello to testpilot",
        store: false,
    });
    console.log("Gemini response received!");
    return response.output_text;

}