# Hosted tutor model retirement repair — December 1, 2026

A live, synthetic lunch starter failed. The API/database health checks succeeded; the owner report showed an actual provider failure, not exhausted app allowance. Cloudflare's official November 5 retirement notice confirms that @cf/qwen/qwen3-30b-a3b-fp8 stopped returning responses on November 20 (410 / 5028). Source: https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/

Use the recommended same-family successor @cf/qwen/qwen3.8-27b on the existing fixed Workers AI endpoint. Its documented request supports max_completion_tokens and reasoning_effort; select low and retain the existing 1,500-token output bound, schema validation, timeout, response-size limit, and conversation history policy. No credentials, permissions, paid plan, billing gateway, voice, speaking pace or authentication change. Model documentation: https://developers.cloudflare.com/workers-ai/models/qwen3.8-27b/

Cloudflare's Workers Free plan provides a daily free allocation and rejects further operations at the limit. The replacement has higher published per-token resource costs, so the free allocation can cover fewer conversations. Existing account/project limits stay intact; no paid fallback is allowed. Pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/

The regression first failed on the retired model URL and then on missing low-effort configuration. Synthetic chat-completion fixtures now prove the successor URL, bounded generation and strict reply parsing. This does not prove Korean correctness for every generated reply or physical-device audio performance. AI assistance was used for diagnosis and implementation. Live verification must follow deployment.

Pre-deployment validation: all 318 automated tests passed, including the new retired-model regression; API build passed. The frontend release was separately verified live. The model repair changes only server-side tutor configuration, leaving the static bundle unchanged.
