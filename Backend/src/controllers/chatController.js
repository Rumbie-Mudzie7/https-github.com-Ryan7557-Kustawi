const { randomUUID } = require('node:crypto');
const { createUIMessageStream, pipeUIMessageStreamToResponse } = require('ai');

const PUBLIC_PROVIDER_ERROR = 'The assistant is temporarily unavailable. Please try again shortly.';
const SAFE_ERROR_CODES = new Set([
  'AI_TIMEOUT',
  'AI_RATE_LIMITED',
  'AI_UNAVAILABLE',
  'AI_INVALID_RESPONSE',
  'AI_PROVIDER_ERROR',
]);

function createChatController({ config, chatService, logger = console }) {
  return async function handleChat(req, res) {
    if (!config.enabled) {
      return res.status(503).json({
        error: {
          code: 'AI_DISABLED',
          message: 'The KIT assistant is temporarily unavailable.',
        },
      });
    }

    const abortController = new AbortController();
    const abortIfDisconnected = () => {
      if (!res.writableEnded && !abortController.signal.aborted) {
        abortController.abort();
      }
    };
    const cleanup = () => {
      req.off('aborted', abortIfDisconnected);
      res.off('close', abortIfDisconnected);
      res.off('finish', cleanup);
    };

    req.once('aborted', abortIfDisconnected);
    res.once('close', abortIfDisconnected);
    res.once('finish', cleanup);

    const stream = createUIMessageStream({
      originalMessages: req.body.messages,
      execute: async ({ writer }) => {
        const textId = randomUUID();
        writer.write({ type: 'text-start', id: textId });
        for await (const delta of chatService.stream(req.validatedMessages, {
          signal: abortController.signal,
        })) {
          writer.write({ type: 'text-delta', id: textId, delta });
        }
        writer.write({ type: 'text-end', id: textId });
      },
      onError: (error) => {
        logger.error('KIT assistant request failed', {
          code: SAFE_ERROR_CODES.has(error?.code) ? error.code : 'AI_PROVIDER_ERROR',
        });
        return PUBLIC_PROVIDER_ERROR;
      },
    });

    pipeUIMessageStreamToResponse({ response: res, stream });
  };
}

module.exports = { createChatController };
