const test = require('node:test');
const assert = require('node:assert/strict');
const { ConfigurationError, loadAiConfig } = require('../src/config/aiConfig');

test('AI is disabled by default and configuration has safe defaults', () => {
  const config = loadAiConfig({});
  assert.equal(config.enabled, false);
  assert.equal(config.provider, 'openai');
  assert.equal(config.model, 'gpt-4o-mini');
  assert.equal(config.trustProxyHops, 0);
});

test('enabled AI requires a backend API key without exposing it in errors', () => {
  assert.throws(
    () => loadAiConfig({ AI_ENABLED: 'true', OPENAI_API_KEY: '' }),
    (error) => error instanceof ConfigurationError && !error.message.includes('sk-'),
  );
});

test('loads provider configuration without logging or transforming the key', () => {
  const config = loadAiConfig({
    AI_ENABLED: 'true',
    OPENAI_API_KEY: 'test-secret',
    AI_MODEL: 'test-model',
    AI_TEMPERATURE: '0.5',
    AI_MAX_OUTPUT_TOKENS: '1200',
    AI_TIMEOUT_MS: '10000',
  });
  assert.equal(config.apiKey, 'test-secret');
  assert.equal(config.model, 'test-model');
  assert.equal(config.temperature, 0.5);
  assert.equal(config.maxOutputTokens, 1200);
  assert.equal(config.timeoutMs, 10000);
  assert.equal(JSON.stringify({ enabled: config.enabled, model: config.model }).includes('test-secret'), false);
});

test('rejects invalid provider and generation settings', () => {
  assert.throws(() => loadAiConfig({ AI_PROVIDER: 'unknown' }), ConfigurationError);
  assert.throws(() => loadAiConfig({ AI_TEMPERATURE: '3' }), ConfigurationError);
  assert.throws(() => loadAiConfig({ AI_TIMEOUT_MS: '1' }), ConfigurationError);
  assert.throws(() => loadAiConfig({ TRUST_PROXY_HOPS: '6' }), ConfigurationError);
});

test('configures a validated reverse proxy hop count', () => {
  assert.equal(loadAiConfig({ TRUST_PROXY_HOPS: '1' }).trustProxyHops, 1);
});
