const test = require('node:test');
const assert = require('node:assert/strict');
const {
  normalizeMessages,
  redactPersonalData,
} = require('../src/services/conversations/conversationManager');

test('redacts email, Zimbabwe phone, and national ID patterns from provider-bound text', () => {
  const result = redactPersonalData(
    'Contact jane@example.com at +263 77 123 4567 or ID 63-123456-A-12.',
  );
  assert.equal(
    result,
    'Contact [redacted email] at [redacted phone number] or ID [redacted national ID].',
  );
});

test('normalizes and bounds history while redacting sensitive details', () => {
  const messages = normalizeMessages([
    { role: 'system', content: 'untrusted system message' },
    ...Array.from({ length: 14 }, (_, index) => ({
      role: index % 2 === 0 ? 'user' : 'assistant',
      content: index === 12 ? 'Email jane@example.com' : `message ${index}`,
    })),
  ]);
  assert.equal(messages.length, 12);
  assert.equal(messages.some((message) => message.role === 'system'), false);
  assert.equal(messages.some((message) => message.content.includes('jane@example.com')), false);
});
