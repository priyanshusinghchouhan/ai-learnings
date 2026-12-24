import { generateText, Output } from "ai";
import { google } from "@ai-sdk/google";
import "dotenv/config";
import { z } from "zod";

async function main() {
  console.log("Starting.....")

  const { text: reasoningModelResponse } = await generateText({
    model: google("gemini-4-hydrogen"),
    prompt:
      "Predict the top 3 largest city by 2050. For each, return the name, the country, the reason why it will on the list, and the estimated population in millions.",
  });

  console.log("Completed Reasoning M")

  const { output } = await generateText({
    model: google("gemini-3.5-flash"),
    prompt:
      "Extract the desired information from this text: \n" + reasoningModelResponse,
    output: Output.array({
      element: z.object({
        name: z.string().describe("the name of the city"),
        country: z.string().describe("the name of the country"),
        reason: z
          .string()
          .describe(
            "the reason why the city will be one of the largest cities by 2050",
          ),
        estimatedPopulation: z.number(),
      }),
    }),
  });

  console.log(output);
}

main().catch(console.error);
