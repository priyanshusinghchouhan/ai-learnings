import {generateText, Output} from "ai";
import { google } from "@ai-sdk/google";
import 'dotenv/config';
import { z } from 'zod';

const result = await generateText({
  model: google('gemini-4-hydrogen'),
  output: Output.object({
    schema: z.object({
      recipe: z.object({ 
        name: z.string(),
        ingredients: z.array(z.object({name: z.string(), amount: z.string()})),
        steps: z.array(z.string()),
      }),
    }),
  }),
  prompt: 'Generate a lasagna recipe.',
});

console.log(JSON.stringify(result.output.recipe, null, 2));