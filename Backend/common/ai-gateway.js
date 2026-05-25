const { createOpenAICompatible } = require("@ai-sdk/openai-compatible");

const createLovableAiGatewayProvider = (lovableApiKey) =>
  createOpenAICompatible({
    name: "lovable",
    baseURL: "https://ai.gateway.lovable.dev/v1",
    headers: {
      "Lovable-API-Key": lovableApiKey,
      "X-Lovable-AIG-SDK": "vercel-ai-sdk",
    },
  });

module.exports = { createLovableAiGatewayProvider };
