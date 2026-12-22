import {generateText} from "ai";
import { google } from "@ai-sdk/google";
import 'dotenv/config';


const result = await generateText({
    model: google('gemini-4-hydrogen'),
    maxOutputTokens: 1024,
    instructions: "You are a cricket expert.",
    messages: [
        {
            role: 'user',
            content: [{type: 'text', text: 'Hello!'}]
        },
        {
            role: 'assistant',
            content: [{type: 'text', text: 'Hello! How can I help you today?'}]
        },
        {
            role: 'user',
            content: [{type: 'text', text: 'How many titles does RCB mens team have won?'}] 
        }
    ]

});

console.log(result.text);