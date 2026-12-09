import "dotenv/config";
import { mastra } from "./mastra";

async function main() {
    const agent = mastra.getAgentById("personal-assistant");

    const response = await agent.generate(
        "Explain what AI agent is in simlpe terms."
    )

  // Print the response
  console.log("\nAI Assistant Response:\n");
  console.log(response.text);
}

main().catch(console.error);

