import "dotenv/config";
import { testGeminiConnection } from "./src/service/geminiService.js";

const test = async () => {
    try {
        const result = await testGeminiConnection();
        console.log("Gemini Response:", result);
    } catch (error) {
        console.error("Gemini Error:", error.message);
    }
};

test();