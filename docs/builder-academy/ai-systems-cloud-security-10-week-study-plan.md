# AI Systems, Cloud & Security: 10-week practical study plan

**Status:** Draft companion in Builder Academy PR #496, not published or merged.  
**Suggested cadence:** 14 December 2026–21 February 2027 (10 weeks, adjustable), 4–5 hours/week.  
**Audience:** Security/GTM professional expanding applied AI, AWS/GCP infrastructure, model evaluation and agent security skills. No coding prerequisites.  
**Completion standard:** Explain the system, diagram it, apply a safe fictional exercise, and teach back tradeoffs. A quiz alone does not establish practical mastery.

## The end goal

Design an AI-assisted research workflow that takes a fictional company name, reads approved public information, produces a sourced brief and stops before any unauthorized change. Compare:
1. Direct model-provider API.
2. AWS-hosted app using Amazon Bedrock and appropriate IAM controls.
3. GCP-hosted app using Vertex AI and appropriate IAM controls.

Deliver a reference architecture, model evaluation sheet, threat model, cross-cloud control map, an independent evidence trail, and a 5-minute buyer-facing walkthrough. Use no production data or real account credentials. Running deployments or paying for API usage is optional and requires separate review.

## Weekly rhythm

- Session A (45 min): Explain the basics with one diagram and glossary.
- Session B (60 min): Read/compare current AWS, GCP and model-provider primary documentation.
- Session C (90 min): Complete a synthetic decision lab or implementation sketch; capture output.
- Session D (30 min): Knowledge check and 3-minute teach-back; record uncertainties.
- Optional (30–60 min): Practical lab, advanced reading or certification crosswalk.

Keep one notebook for **concept, diagram, evidence, self-test, confidence (not started / explained / applied / taught back), source date and open questions**.

## Weeks and deliverables

| Week | Dates | Fundamentals and technical specifics | AWS/GCP/frontier-model connection | Proof of learning |
| --- | --- | --- | --- | --- |
| 1 | Dec 14–20 | AI/LLMs, training versus inference, token/context, embeddings, RAG, application vs model | Model host vs application host | Explain request path and annotate system diagram |
| 2 | Dec 21–27 | Frontier models, versioning, tool calling, structured output, evaluation, open vs closed weights | Direct APIs, Bedrock, Vertex AI; provider/platform contracts | Repeat a fixture-only model comparison, document unknowns |
| 3 | Dec 28–Jan 3 | Cloud compute, regions, storage, VPC, serverless, containers, shared responsibility | EC2/ECS/Lambda/S3 vs Compute Engine/Cloud Run/GKE/Cloud Storage | Diagram two functionally equivalent deployments |
| 4 | Jan 4–10 | Authentication vs authorization, OAuth, workload identity, least privilege, encryption and secrets | IAM/STS/Secrets Manager/KMS vs IAM/Workload Identity Federation/Secret Manager/Cloud KMS | Trace one scoped agent-to-data authorization flow |
| 5 | Jan 11–17 | REST APIs, MCP servers, skills, harnesses, agent loops, policies, failure boundaries | Bedrock AgentCore components vs Vertex AI Agent Builder/ADK/Agent Engine | Design two read-only tools and permitted actions |
| 6 | Jan 18–24 | Retrieval, structured outputs, source verification, retries, async work, telemetry, cost | Compare equivalent agent run paths on both clouds and direct provider | Fixture-only research-to-brief prototype and test criteria |
| 7 | Jan 25–31 | Prompt injection, trust boundaries, unsafe tools, sandboxing, attack paths, credentials | Cloud IAM, data access, service/agent identity | Threat model the prototype and restrict two permission edges |
| 8 | Feb 1–7 | Discovery, security posture, runtime enforcement, alerts, evidence and response | CloudTrail/GuardDuty/Security Hub vs Cloud Audit Logs/Security Command Center | Trace a fictional blocked export and independent verification |
| 9 | Feb 8–14 | AI RMF, OWASP, governance, retention, model risk, false positives, selection and POV metrics | Compare specialist agent-security categories to cloud-native controls | Buyer-driven scorecard, source-backed optional Bay study |
| 10 | Feb 15–21 | Architecture integration, tradeoffs, risk presentation and evaluation | Direct API vs AWS vs GCP, same workload and constraints | Capstone packet and 3–5 minute technical + executive teach-backs |

## Day 1: immediately actionable

Read existing Academy modules `what-is-ai` and `llms-models-inference-gateways`, then create a six-node sketch: **person → application/agent → model access → tool → protected resource → evidence**. Answer:
- What does the model do versus the surrounding application?
- Which system handles inference? Which executes the tool?
- What information leaves the application's trust boundary?
- Which service identity can read or change the resource?
- What would prove the tool effect actually occurred?

Use this as the baseline drawing for each week's modifications. No live tokens or deployments.

## Existing sources to reuse (do not duplicate)

- Builder Academy registered lessons: `what-is-ai`, `privacy`, `llms-models-inference-gateways`, `evaluate-ai-models`, `reading-code-and-yaml`, `mcp-vs-rest-api`, `skills`, `fde-ai-agent-engineering`, `better-auth-gtm-workspace`.
- [Foundational agent-security lesson](ai-agent-security-foundations.md) and [learning roadmap](ai-agent-security-learning-roadmap.md) (current draft).
- [Agent harnesses companion](ai-agent-harnesses.md); [Identity across channels](identity-across-channels.md).
- [Stack Atlas AWS 8-module curriculum](https://github.com/heyfunwhoa/security-market-map/blob/main/docs/market-research/aws-security-learning-curriculum-2026-11.md) and Cedar Ridge synthetic learning scenario; these are research/prototype materials, not complete registered Academy courseware.
- [Frontier model evaluation contract](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/architecture/ADR-005-frontier-model-contracts.md), which is proposed and fixture-only.
- [Stack Atlas AI agent runtime category](https://github.com/heyfunwhoa/security-market-map/blob/main/context/categories/agentic-runtime.md) and adjacent MCP, governance, model APIs and inference-platform categories.
- [Bay optional product case study](products/bay/README.md), only after general concepts.

## Primary documentation to consult when starting the relevant week

- AWS AgentCore: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html
- AWS security reference: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/welcome.html
- Google Cloud Agent Builder: https://docs.cloud.google.com/agent-builder
- Google Cloud Vertex AI: https://cloud.google.com/vertex-ai
- Anthropic model/version overview: https://platform.claude.com/docs/en/models/overview
- OpenAI API models: https://platform.openai.com/docs/models
- Google Gemini API models: https://ai.google.dev/gemini-api/docs/models
- Model Context Protocol: https://modelcontextprotocol.io/
- OWASP GenAI: https://genai.owasp.org/
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework

Model IDs, product branding, feature support and platform availability can change. Recheck primary documentation on the day a learner uses a module; don't embed dated leaderboards in evergreen lessons.

## Gating and adaptive pacing

- **At the beginning of each week:** 3 recall questions from the previous week; if concepts aren't clear, repeat the relevant 20-minute lesson before proceeding.
- **At the end:** explain a diagram, answer one applied scenario and list unknowns.
- If already comfortable with a topic, skip repeated reading but **complete the applied exercise**.
- During intensive job-interview weeks, use the 90-minute minimum version (read 20, diagram 30, teach-back 15, review 25); keep the same sequence rather than restarting.
- No mandatory paid cloud accounts or certifications. Hands-on cloud provisioning requires separate account, budget, deletion and security controls.
- Week 10 is successful when a reader can distinguish the model, application, infrastructure and security owners, verify whether an agent action actually happened, and discuss evidence and business tradeoffs without claiming unsupported product capabilities.

## Implementation boundary

This is a written learning plan, not an automatically scheduled task, published catalog lesson, progress database, paid integration or certification. The existing Academy pathway reuses registered lessons. Any new interactive lab, GCP comparative lessons or live model evaluations require separate authoring and verification.
