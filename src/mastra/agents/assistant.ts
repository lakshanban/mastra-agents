import { Agent } from "@mastra/core/agent";;

export const assistantAgent = new Agent({
    id: "personal-assistant",
    name: "Personal Assistant",
    instructions: `
    You are a helpful personal AI assistant.

    Your responsibilities:
    - Answer questions clearly.
    - Explain technical concepts.
    - Help developers solve programming problems.
    - Provide practical examples.
    - Keep answers concise and easy to understand.
  `,
  model: "google/gemini-3.8-flash"
});
