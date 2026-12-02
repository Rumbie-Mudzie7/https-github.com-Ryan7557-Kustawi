const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { createChatController } = require('../controllers/chatController');
const { validateChatRequest } = require('../middleware/validateChatRequest');
const { createProviderClient } = require('../services/ai/providerClient');
const { ChatService } = require('../services/ai/chatService');
const { createDefaultKnowledgeRetriever } = require('../services/knowledge/knowledgeRetriever');

function createChatRouter({ config, chatService, logger = console } = {}) {
  const router = express.Router();
  const service = chatService || new ChatService({
    provider: config.enabled ? createProviderClient(config) : null,
    knowledgeRetriever: createDefaultKnowledgeRetriever(process.env, logger),
  });
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_req, res) => res.status(429).json({
      error: {
        code: 'RATE_LIMITED',
        message: 'Too many assistant requests. Please try again later.',
      },
    }),
  });

  router.post('/chat', limiter, validateChatRequest, createChatController({
    config,
    chatService: service,
    logger,
  }));
  return router;
}

module.exports = { createChatRouter };
