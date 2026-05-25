const express = require('express');
const router = express.Router();
const geminiService = require('../services/geminiService');

/**
 * @route   POST /api/chat
 * @desc    Handles streaming chat responses with tool calls via Gemini
 * @access  Public
 */
router.post('/chat', async (req, res) => {
    try {
        const { messages } = req.body;
        
        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({ error: "Missing GEMINI_API_KEY" });
        }

        // Normalize frontend messages (handles older parts-based schemas and formats them into a clean content schema)
        const normalizedMessages = (messages || []).map(msg => {
            let content = msg.content;
            if (!content && msg.parts) {
                content = msg.parts.map(p => {
                    if (p.type === 'text') return p.text;
                    return '';
                }).join('');
            }
            return {
                role: msg.role,
                content: content || '',
            };
        });

        // Trigger the streaming response from the service
        const result = geminiService.streamChat(normalizedMessages);

        // Stream the UI message stream response directly to Express res
        result.pipeUIMessageStreamToResponse(res, { originalMessages: messages });
    } catch (error) {
        console.error("Chat Route Error:", error);
        res.status(500).json({ error: "Failed to process chat request" });
    }
});

module.exports = router;
