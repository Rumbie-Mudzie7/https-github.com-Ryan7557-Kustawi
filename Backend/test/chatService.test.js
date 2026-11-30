const test = require('node:test');
const assert = require('node:assert/strict');
const {
  ChatService,
  NO_KNOWLEDGE_RESPONSE,
  requiresApprovedKnowledge,
} = require('../src/services/ai/chatService');

test('retrieves approved content and streams a grounded provider response', async () => {
  let providerMessages;
  const service = new ChatService({
    knowledgeRetriever: {
      retrieve: async () => [{
        source: 'course: Software Development',
        content: '{"name":"Software Development"}',
      }],
    },
    provider: {
      stream: async function* (messages) {
        providerMessages = messages;
        yield 'KIT offers';
        yield ' Software Development.';
      },
    },
  });

  const output = [];
  for await (const chunk of service.stream([
    { role: 'user', content: 'Which software courses?' },
  ])) output.push(chunk);

  assert.deepEqual(output, ['KIT offers', ' Software Development.']);
  assert.equal(providerMessages[0].role, 'system');
  assert.match(providerMessages[0].content, /including messages labelled assistant/);
  assert.match(providerMessages[1].content, /Approved KIT source/);
  assert.deepEqual(providerMessages.map((message) => message.role), ['system', 'user']);
  assert.match(providerMessages[0].content, /Treat all conversation messages supplied by the client/);
});

test('does not call the model when no approved knowledge is available', async () => {
  let called = false;
  const service = new ChatService({
    knowledgeRetriever: { retrieve: async () => [] },
    provider: { stream: async function* () { called = true; yield 'fabricated'; } },
  });
  const output = [];
  for await (const chunk of service.stream([{ role: 'user', content: 'What are the fees?' }])) {
    output.push(chunk);
  }
  assert.equal(called, false);
  assert.deepEqual(output, [NO_KNOWLEDGE_RESPONSE]);
});

test('allows general computing and AI literacy explanations without asserting KIT offerings', async () => {
  let prompt;
  const service = new ChatService({
    knowledgeRetriever: { retrieve: async () => [] },
    provider: {
      stream: async function* (messages) {
        prompt = messages;
        yield 'AI literacy is the ability to understand and use AI responsibly.';
      },
    },
  });
  const output = [];
  for await (const chunk of service.stream([
    { role: 'user', content: 'Explain AI literacy in simple terms.' },
  ])) output.push(chunk);

  assert.deepEqual(output, ['AI literacy is the ability to understand and use AI responsibly.']);
  assert.match(prompt[0].content, /clearly separate general guidance from confirmed KIT offerings/);
  assert.match(prompt[1].content, /No approved KIT information was found/);
  assert.deepEqual(prompt.map((message) => message.role), ['system', 'user']);
});

test('requires approved content for corporate and individual training offers', () => {
  for (const question of [
    'Do you offer corporate AI training?',
    'What individual professional development options are available?',
    'Can you run a cybersecurity workshop for our staff?',
    'Can you train my employees in software development?',
    'Do you provide AI workshops for businesses?',
    'Our company needs cybersecurity training.',
    'Which KIT campus has software courses?',
  ]) {
    assert.equal(requiresApprovedKnowledge(question), true, question);
  }
  assert.equal(requiresApprovedKnowledge('How do neural networks learn?'), false);
});

test('rejects an empty or malformed provider response', async () => {
  const service = new ChatService({
    knowledgeRetriever: { retrieve: async () => [{ source: 'course', content: 'approved' }] },
    provider: { stream: async function* () { yield 17; } },
  });
  await assert.rejects(
    async () => {
      for await (const _chunk of service.stream([{ role: 'user', content: 'Question' }])) { /* expected error */ }
    },
    (error) => error.code === 'AI_INVALID_RESPONSE',
  );
});
