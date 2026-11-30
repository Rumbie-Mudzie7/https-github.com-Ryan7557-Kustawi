class AiError extends Error {
  constructor(code, message, status = 502) {
    super(message);
    this.name = 'AiError';
    this.code = code;
    this.status = status;
  }
}

function classifyProviderError(error) {
  if (error instanceof AiError) return error;

  const status = Number(error?.status);
  const name = String(error?.name || '');
  const code = String(error?.code || '');

  if (
    name.includes('Timeout') ||
    code === 'ETIMEDOUT' ||
    code === 'UND_ERR_CONNECT_TIMEOUT'
  ) {
    return new AiError('AI_TIMEOUT', 'The assistant took too long to respond.', 504);
  }
  if (status === 429 || name === 'RateLimitError') {
    return new AiError('AI_RATE_LIMITED', 'The assistant is busy. Please try again shortly.', 429);
  }
  if (name.includes('APIConnection')) {
    return new AiError('AI_UNAVAILABLE', 'The assistant is temporarily unavailable.', 503);
  }
  return new AiError('AI_PROVIDER_ERROR', 'The assistant could not complete this request.', 502);
}

module.exports = { AiError, classifyProviderError };
