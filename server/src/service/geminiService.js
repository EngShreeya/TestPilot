import {GoogleGenAI} from "@google/genai";
import { buildTestPlanPrompt } from "../prompts/testPlanPrompt.js";
import { testPlanSchema } from "../validators/testPlanSchema.js";
export const  client =new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const generateTestPlan =async(url,goal)=>{
console.log("Sending request to Gemini...");
const prompt = buildTestPlanPrompt(url, goal);
    const response = await client.interactions.create({
        model: "gemini-3.8-flash",
        input: prompt,
        store: false,
    });
    console.log("Gemini response received!");
    let data;
  try{data=JSON.parse(response.output_text);}
  catch (error) {
     throw new Error("Gemini returned invalid JSON");
}
    
    
    const validation = testPlanSchema.safeParse(data);




  if (!validation.success) {
    const errors = validation.error.issues
        .map(issue => issue.message)
        .join(", ");

    throw new Error(`Invalid test plan: ${errors}`);
}
    return validation.data;

}