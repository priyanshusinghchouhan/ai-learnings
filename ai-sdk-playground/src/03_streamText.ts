import {streamText} from "ai";
import { google } from "@ai-sdk/google";
import 'dotenv/config';

const result = streamText({
    model: google('gemini-3.5-flash-lite'),
    prompt: "How many titles does RCB have won?"
});

for await (const textPart of result.textStream) {
    console.log(textPart);
}


// const result = streamText({
//   model: google('gemini-3.5-flash-lite'),
//   instructions: 'You are a helpful chatbot.',
//   messages: [
//     {
//       role: 'user',
//       content: [{ type: 'text', text: 'Hello!' }],
//     },
//     {
//       role: 'assistant',
//       content: [{ type: 'text', text: 'Hello! How can I help you today?' }],
//     },
//     {
//       role: 'user',
//       content: [{ type: 'text', text: 'I need help with my computer.' }],
//     },
//   ],
// });

// for await (const textPart of result.textStream) {
//   console.log(textPart);
// }