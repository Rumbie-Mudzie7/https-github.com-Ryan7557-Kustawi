# KIT Assistant backend

The assistant runs inside the existing Express API. OpenAI is accessed only from the backend through the official `openai` SDK. The React app must never receive the OpenAI API key.

## Configuration

Copy `.env.example` to `.env` for local work. Set `AI_ENABLED=true` and provide `OPENAI_API_KEY` to enable generation. Configuration is validated while the server starts; invalid values stop startup with a message that does not contain secret values.

| Variable | Default | Purpose |
| --- | --- | --- |
| `AI_ENABLED` | `false` | Feature flag; a disabled assistant returns a JSON 503 response. |
| `AI_PROVIDER` | `openai` | Provider selection. OpenAI is the only registered provider currently. |
| `OPENAI_API_KEY` | unset | Server-side credential required when AI is enabled. |
| `AI_MODEL` | `gpt-4o-mini` | OpenAI chat model. |
| `AI_TEMPERATURE` | `0.2` | Generation temperature from 0 to 2. |
| `AI_MAX_OUTPUT_TOKENS` | `800` | Maximum generated output tokens (1-8192). |
| `AI_TIMEOUT_MS` | `20000` | Provider request timeout (1000–120000 ms). |
| `AI_MAX_RETRIES` | `1` | OpenAI SDK retry limit (0–3). |
| `TRUST_PROXY_HOPS` | `0` | Number of trusted reverse-proxy hops. Set to the exact deployment topology so rate limits use the client IP safely. |
| `SUPABASE_URL` / `SUPABASE_PUBLISHABLE_KEY` | unset | Optional read-only KIT knowledge source. Set both or neither. |
| `CORS_ORIGIN` | `http://localhost:8081` | Comma-separated allowed origins; configure the production frontend origin for deployment. |

Never put `OPENAI_API_KEY` or other server secrets in a `VITE_` variable. The publishable Supabase key is used only for the existing RLS-protected knowledge reads; do not substitute a service-role key without a separate access-control review.

## Service layout

- `src/config/aiConfig.js` validates feature and provider configuration.
- `src/services/ai/providerClient.js` adapts OpenAI streaming behind a provider client interface.
- `src/services/ai/chatService.js` orchestrates retrieval, prompt construction, and generation.
- `src/services/ai/promptBuilder.js` defines safety and grounding instructions.
- `src/services/knowledge/knowledgeRetriever.js` reads the existing `courses` source and allowlists fields before passing content to the model; campus answers come only from the two KIT-approved facts in this service.
- `src/services/conversations/conversationManager.js` bounds and normalizes in-memory request history and redacts common email, Zimbabwe phone, and national-ID patterns before provider calls; this phase does not add transcript storage.
- `src/services/courses/courseRecommendationService.js` offers a retrieval-backed recommendation primitive.
- `src/services/enquiries/enquiryService.js` validates enquiry details without persisting or submitting them.
- `src/middleware/validateChatRequest.js`, `src/controllers/chatController.js`, and `src/routes/chatRoutes.js` validate and serve the existing UI-message streaming endpoint with a request rate limit.

The chat endpoint exposes no model tools and cannot execute model-generated actions. It uses only approved retrieved source data for KIT-specific facts and returns a fixed "not confirmed" response when retrieval finds no supporting content. General computing and AI literacy questions can be answered without making KIT-specific claims. The two campus names/locations supplied by KIT are included as approved facts. Retrieval of course records currently uses bounded table reads and lexical matching, not vector search; the actual database schema and approved-content publishing workflow must be verified before expanding the corpus or adding migrations.

The in-memory rate limiter is suitable for a single process only. For horizontally scaled or serverless deployments, configure a shared `express-rate-limit` store before relying on it as a production abuse-control boundary. Configure `TRUST_PROXY_HOPS` to the exact proxy topology; do not enable blanket proxy trust on a directly exposed server.

## Development

Use Node.js 20 or newer. Run `npm run dev` from `Backend/` to start the API with Node's built-in file watcher, or `npm start` for a normal start.

## Tests

Run `npm test` from `Backend/`. Tests use Node's built-in test runner and stub the provider; they do not call OpenAI or require a real API key.
