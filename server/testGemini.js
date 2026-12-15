import "dotenv/config";
import { generateTestPlan } from "./src/service/geminiService.js";

const test = async () => {
    try {
        const result = await generateTestPlan(  "https://example.com",
            "Check whether the homepage loads successfully");
         console.log("Generated Test Plan:");
                 console.log(JSON.stringify(result, null, 2));

    } catch (error) {
        console.error("Gemini Error:", error);
    }
};

test();