import {generateText} from "ai";
import { google } from "@ai-sdk/google";
import 'dotenv/config';

const result = await generateText({
    model: google('gemini-4-hydrogen'),
    prompt: "How many titles does RCB have won?"
});

console.log(result);
