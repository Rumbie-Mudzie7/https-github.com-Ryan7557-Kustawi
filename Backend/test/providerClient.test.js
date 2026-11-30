const test = require('node:test');
const assert = require('node:assert/strict');
const { OpenAiProviderClient } = require('../src/services/ai/providerClient');

function providerConfig() {
  return {
    apiKey: 'test-secret',
    model: 'test-model',
    temperature: 0.2,
    maxOutputTokens: 200,
    timeoutMs: 3000,
    maxRetries: 0,
  };
}

test('streams provider text and sends configured generation parameters', async () => {
  let request;
  const client = {
    chat: {
      completions: {
        create: async (payload) => {
          request = payload;
          return (async function* () {
            yield { choices: [{ delta: { content: 'Hello' } }] };
            yield { choices: [{ delta: { content: ' KIT' } }] };
          })();
        },
      },
    },
  };
  const provider = new OpenAiProviderClient(providerConfig(), client);
  const chunks = [];
  for await (const chunk of provider.stream([{ role: 'user', content: 'Hi' }])) chunks.push(chunk);

  assert.deepEqual(chunks, ['Hello', ' KIT']);
  assert.equal(request.model, 'test-model');
  assert.equal(request.max_completion_tokens, 200);
  assert.equal(request.temperature, 0.2);
  assert.equal(request.stream, true);
});

test('configures the official OpenAI client with the backend key, timeout, and retry limit', () => {
  const provider = new OpenAiProviderClient(providerConfig());
  assert.equal(provider.client.apiKey, 'test-secret');
  assert.equal(provider.client.timeout, 3000);
  assert.equal(provider.client.maxRetries, 0);
});

test('forwards client cancellation to the provider SDK request', async () => {
  let requestOptions;
  const client = {
    chat: {
      completions: {
        create: async (_payload, options) => {
          requestOptions = options;
          return (async function* () {})();
        },
      },
    },
  };
  const provider = new OpenAiProviderClient(providerConfig(), client);
  const controller = new AbortController();
  for await (const _chunk of provider.stream([], { signal: controller.signal })) {
    assert.fail('Expected empty stream');
  }
  assert.equal(requestOptions.signal, controller.signal);
});

test('converts timeouts and rate limits into safe provider errors', async () => {
  for (const [providerError, expectedCode, expectedStatus] of [
    [Object.assign(new Error('private details'), { name: 'APIConnectionTimeoutError' }), 'AI_TIMEOUT', 504],
    [Object.assign(new Error('private details'), { status: 429 }), 'AI_RATE_LIMITED', 429],
    [Object.assign(new Error('private details'), { status: 500 }), 'AI_PROVIDER_ERROR', 502],
  ]) {
    const client = {
      chat: { completions: { create: async () => { throw providerError; } } },
    };
    const provider = new OpenAiProviderClient(providerConfig(), client);
    await assert.rejects(
      async () => {
        for await (const _chunk of provider.stream([])) { /* expected error */ }
      },
      (error) => error.code === expectedCode && error.status === expectedStatus &&
        !error.message.includes('private details'),
    );
  }
});

test('rejects malformed provider text output', async () => {
  const client = {
    chat: {
      completions: {
        create: async () => (async function* () {
          yield { choices: [{ delta: { content: { invalid: true } } }] };
        })(),
      },
    },
  };
  const provider = new OpenAiProviderClient(providerConfig(), client);
  await assert.rejects(
    async () => {
      for await (const _chunk of provider.stream([])) { /* expected error */ }
    },
    (error) => error.code === 'AI_INVALID_RESPONSE',
  );
});
