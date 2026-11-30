const { AiError } = require('../../utils/aiErrors');
const { buildPrompt } = require('./promptBuilder');
const { getLatestUserMessage, normalizeMessages } = require('../conversations/conversationManager');

const NO_KNOWLEDGE_RESPONSE =
  "I couldn't find approved KIT information to confirm that. Please contact KIT admissions for the latest details.";

const KIT_SPECIFIC_TERMS = /\b(kustawi|kit|course|courses|program|programmes|programme|tuition|fees?|price|cost|campus|campuses|admissions?|enrol(?:l)?ment|apply|application|entry\s+requirements?|prerequisites?|intake|study\s+at|offer(?:s|ed)?|available\s+at|duration|timetable|(?:corporate|individual|professional|staff|employee|team)\s+(?:training|development|workshop|course)|(?:training|workshop|professional\s+development)\s+(?:options?|program(?:me)?s?|course|for\s+(?:my|our|your)\s+(?:team|staff|company|business)))\b/i;

const ORGANIZATIONAL_TRAINING_REQUEST =
  /\b(?:do|does|can|could|would)\s+(?:you|KIT)\s+(?:offer|provide|run|deliver|teach|have|train)\b.{0,100}\b(?:training|workshops?|courses?|programmes?|programs?|staff|employees?|team)\b/i;
const ORGANIZATIONAL_TRAINING_AUDIENCE =
  /\b(?:corporate|companies|company|business(?:es)?|organisations?|organizations?|staff|employees?|my\s+team|our\s+team)\b.{0,80}\b(?:train|training|workshops?|courses?|programmes?|programs?|develop(?:ment)?)\b/i;

function requiresApprovedKnowledge(query) {
  return KIT_SPECIFIC_TERMS.test(query) ||
    ORGANIZATIONAL_TRAINING_REQUEST.test(query) ||
    ORGANIZATIONAL_TRAINING_AUDIENCE.test(query);
}

class ChatService {
  constructor({ provider, knowledgeRetriever }) {
    this.provider = provider;
    this.knowledgeRetriever = knowledgeRetriever;
  }

  async *stream(messages, { signal } = {}) {
    const history = normalizeMessages(messages);
    const query = getLatestUserMessage(history);
    const documents = await this.knowledgeRetriever.retrieve(query);
    if (documents.length === 0 && requiresApprovedKnowledge(query)) {
      yield NO_KNOWLEDGE_RESPONSE;
      return;
    }

    let receivedText = false;
    for await (const delta of this.provider.stream(buildPrompt(history, documents), { signal })) {
      if (typeof delta !== 'string') {
        throw new AiError(
          'AI_INVALID_RESPONSE',
          'The assistant returned an invalid response.',
          502,
        );
      }
      if (delta) {
        receivedText = true;
        yield delta;
      }
    }

    if (!receivedText) {
      throw new AiError(
        'AI_INVALID_RESPONSE',
        'The assistant returned an empty response.',
        502,
      );
    }
  }
}

module.exports = { ChatService, NO_KNOWLEDGE_RESPONSE, requiresApprovedKnowledge };
