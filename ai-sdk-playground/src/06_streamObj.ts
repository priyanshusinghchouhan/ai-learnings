import { streamText, Output } from "ai";
import { google } from "@ai-sdk/google";
import "dotenv/config";
import { z } from "zod";

const { partialOutputStream } = streamText({
  model: google('gemini-4-hydrogen'),
  output: Output.object({
    schema: z.object({
      recipe: z.object({
        name: z.string(),
        ingredients: z.array(z.string()),
        steps: z.array(z.string()),
        calories: z.string().describe('list down the calories per 100grams for cooked portion')
      }),
    }),
  }),

  prompt: 'Generate a bihari-style aloo gobhi matar curry recipe.',
  onEnd({usage}) { 
    console.log('Token usage:', usage);
  }

});

console.log('Response.....')

for await (const partialObject of partialOutputStream) {
  console.log(partialObject);
}