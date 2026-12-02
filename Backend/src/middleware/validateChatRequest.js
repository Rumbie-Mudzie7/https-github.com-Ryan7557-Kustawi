const { z } = require('zod');

const MAX_MESSAGE_LENGTH = 4000;
const MAX_TOTAL_LENGTH = 12000;

const MessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().max(MAX_MESSAGE_LENGTH).optional(),
  parts: z.array(z.object({
    type: z.string(),
    text: z.string().max(MAX_MESSAGE_LENGTH).optional(),
  })).max(40).optional(),
});

const ChatRequestSchema = z.object({
  messages: z.array(MessageSchema).min(1).max(20),
});

function validateChatRequest(req, res, next) {
  const result = ChatRequestSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: {
        code: 'INVALID_REQUEST',
        message: 'Send between 1 and 20 valid chat messages.',
      },
    });
  }

  const messages = result.data.messages.map((message) => {
    const content = message.content ?? (message.parts || [])
      .filter((part) => part.type === 'text')
      .map((part) => part.text || '')
      .join('');
    return { role: message.role, content: content.trim() };
  });
  const totalLength = messages.reduce((total, message) => total + message.content.length, 0);
  const hasInvalidTurnOrder = messages.some((message, index) =>
    index > 0 && message.role === messages[index - 1].role,
  );
  if (
    messages[0].role !== 'user' ||
    messages.some((message) => message.content.length === 0) ||
    totalLength > MAX_TOTAL_LENGTH ||
    messages[messages.length - 1].role !== 'user' ||
    hasInvalidTurnOrder
  ) {
    return res.status(400).json({
      error: {
        code: 'INVALID_REQUEST',
        message: 'Chat history must start with a user message, alternate user and assistant messages, end with a user message, and stay within the request size limit.',
      },
    });
  }

  req.validatedMessages = messages;
  return next();
}

module.exports = { validateChatRequest };
