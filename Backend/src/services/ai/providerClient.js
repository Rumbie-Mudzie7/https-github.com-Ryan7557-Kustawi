const OpenAI = require('openai');
const { AiError, classifyProviderError } = require('../../utils/aiErrors');

class OpenAiProviderClient {
  constructor(config, client = new OpenAI({
    apiKey: config.apiKey,
    timeout: config.timeoutMs,
    maxRetries: config.maxRetries,
  })) {
    this.config = config;
    this.client = client;
  }

  async *stream(messages, { signal } = {}) {
    let responseStream;
    try {
      responseStream = await this.client.chat.completions.create(
        {
          model: this.config.model,
          messages,
          temperature: this.config.temperature,
          max_completion_tokens: this.config.maxOutputTokens,
          stream: true,
        },
        signal ? { signal } : undefined,
      );

      for await (const chunk of responseStream) {
        const content = chunk?.choices?.[0]?.delta?.content;
        if (content === undefined || content === null) continue;
        if (typeof content !== 'string') {
          throw new AiError(
            'AI_INVALID_RESPONSE',
            'The assistant returned an invalid response.',
            502,
          );
        }
        if (content) yield content;
      }
    } catch (error) {
      throw classifyProviderError(error);
    }
  }
}

function createProviderClient(config) {
  if (config.provider !== 'openai') {
    throw new AiError('AI_PROVIDER_UNSUPPORTED', 'The configured AI provider is unsupported.', 503);
  }
  return new OpenAiProviderClient(config);
}

module.exports = { OpenAiProviderClient, createProviderClient };
