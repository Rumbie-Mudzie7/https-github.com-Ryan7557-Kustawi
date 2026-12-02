const MAX_HISTORY_MESSAGES = 12;

function redactPersonalData(content) {
  return content
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[redacted email]')
    .replace(/\b\d{2}-\d{6,7}-[A-Z]-\d{2}\b/gi, '[redacted national ID]')
    .replace(/(?<!\w)(?:\+?263|0)(?:[\s().-]*\d){9}(?!\w)/g, '[redacted phone number]');
}

function normalizeMessages(messages) {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((message) => message && (message.role === 'user' || message.role === 'assistant'))
    .map((message) => ({
      role: message.role,
      content: redactPersonalData(String(message.content || '').trim()),
    }))
    .filter((message) => message.content.length > 0)
    .slice(-MAX_HISTORY_MESSAGES);
}

function getLatestUserMessage(messages) {
  return [...messages].reverse().find((message) => message.role === 'user')?.content || '';
}

module.exports = { getLatestUserMessage, normalizeMessages, redactPersonalData };
