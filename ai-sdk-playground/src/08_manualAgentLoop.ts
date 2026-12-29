import { streamText, tool, type ModelMessage } from "ai";
import { google } from "@ai-sdk/google";
import "dotenv/config";
import { z } from "zod";

async function getWeather(input: {location: string}) {
  const location = input.location;

  return `The weather in ${location} is ${Math.floor(Math.random() * 100)} degrees.`;
}

const messages: ModelMessage[] = [
  {
    role: "user",
    content: "Get the weather in Delhi and UP",
  },
];

async function main() {
  while (true) {
    console.log('Inside main true');
    const result = streamText({
      model: google("gemini-4-hydrogen"),
      messages: messages,
      tools: {
        getWeather: tool({
          description: "Get the current weather in a given location",
          inputSchema: z.object({
            location: z.string(),
          }),
        }),
      },
    });

    for await (const chunk of result.stream) {
      if (chunk.type === "text-delta") {
        process.stdout.write(chunk.text);
      }

      if (chunk.type === "tool-call") {
        console.log("\\nCalling tool:", chunk.toolName);
      }
    }

    // Add LLM generated messages to the message history
    const responseMessages = await result.responseMessages;
    messages.push(...responseMessages);

    const finishReason = await result.finishReason;

    if(finishReason === 'tool-calls'){
        const toolCalls = await result.toolCalls;

        for(const toolCall of toolCalls) {
            if(toolCall.toolName === 'getWeather'){

                if (toolCall.dynamic) {
                    continue;
                }

                console.log('Calling tool manually');
                const toolOutput = await getWeather(toolCall.input);

                messages.push({
                    role: 'tool',
                    content: [
                        {
                            toolName: toolCall.toolName,
                            toolCallId: toolCall.toolCallId,
                            type: 'tool-result',
                            output: { type: 'text', value: toolOutput },
                        }
                    ]
                })
            }
        }
    } else {
      console.log('\\n\\nFinal message history:');
      console.dir(messages, { depth: null });
      break;
    }
  }
}

main().catch(console.error);
