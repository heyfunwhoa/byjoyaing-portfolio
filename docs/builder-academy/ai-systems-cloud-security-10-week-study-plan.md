# AI Systems, Cloud & Security: learning framework and 10-week study plan

**Status:** Draft companion in Builder Academy PR #496, not published or merged.  
**Suggested cadence:** 10 flexible study blocks, approximately 4–5 hours each. Week numbers express learning order, not calendar commitments. Start from the current learner checkpoint and use the baseline check to choose the next gap.  
**Audience:** Security/GTM professional expanding applied AI, AWS/GCP infrastructure, model evaluation and agent security skills. No coding prerequisites.  
**Completion standard:** Explain the system, diagram it, apply a safe fictional exercise, and teach back tradeoffs. A quiz alone does not establish practical mastery.

## Learning framework

**Purpose:** Build transferable understanding of AI systems, cloud infrastructure and security, then use that understanding to evaluate particular products. This is an authored instructional design proposal, not a certification or a claim of proven educational effectiveness.

Use the same six competency lenses throughout the pathway. They describe what the learner does, not six new courses.

| Competency lens | Learner task | Evidence to retain |
| --- | --- | --- |
| Learn | Explain the concept, why it matters, and where it sits in the system | A plain-language explanation and annotated diagram |
| Use | Work through an existing lesson or bounded exercise; identify what its output can and cannot establish | Original answer, feedback and learner correction |
| Build | Extend the same research workflow with one design, fixture or separately authorized implementation | A scoped artifact, assumptions and an accurate design/execution label |
| Evaluate | Compare alternatives against the same task, constraints and expected results | A comparison with source support, failure cases, unknowns and actual measurements where available |
| Govern | Specify identity, permissions, data boundaries, approvals, evidence, recovery and cost limits | A control map naming the owner, enforcement point and verification needed |
| Lead | Explain the decision to a technical buyer and an executive, including tradeoffs | A concise teach-back, recommendation and condition that would change it |

For each topic, follow **concept → architecture → AWS/GCP/model examples → bounded practice → evidence and correction → buyer explanation**. Begin with the shared concept before introducing product names. Use the same requirements when comparing providers; comparable purposes do not imply interchangeable products or equivalent controls. Bay is an optional application of the security concepts after those concepts are understood.

### Competency map and observable outcomes

| Study blocks | Transferable capability | Existing material to reuse | Observable outcome |
| --- | --- | --- | --- |
| 1–2 | Models, inference and evaluation literacy | `what-is-ai`, `privacy`, `llms-models-inference-gateways`, `evaluate-ai-models` | Distinguish model, provider, application and hosting platform; design a comparison and identify what remains unmeasured |
| 3 | Cloud architecture and shared responsibility | Existing Stack Atlas AWS curriculum and Cedar Ridge scenario; concept-matched GCP reading | Diagram compute, storage and network boundaries on AWS and GCP, with ownership and differences explicit |
| 4 | Identity and authorization | `better-auth-gtm-workspace`, authentication/authorization and identity companions | Trace who requests an action, which identity invokes it, what is permitted and where denial occurs |
| 5–6 | Agent workflows, data and reliability | `mcp-vs-rest-api`, `skills`, `fde-ai-agent-engineering`, harness and existing research exercises | Separate model proposal from tool execution; predict a duplicate, missing-evidence or failed-tool outcome and explain recovery |
| 7–8 | Agent security and operational evidence | Agent-security foundation, existing runtime/MCP/application-security categories | Identify a trust boundary, propose a control, and distinguish an attempted action, a policy decision and a verified effect |
| 9–10 | Governance, product evaluation and technical leadership | Existing model-evaluation material, category evidence and optional Bay study | Defend a scoped comparison and POV recommendation, state evidence gaps, and teach it to technical and executive audiences |

These rows are a crosswalk for existing lessons and exercises, not new catalog IDs. Use the learner's existing approved capstone and practice record when present. The research workflow below is a reference scenario; it does not require a second app, dataset, capstone or tracker.

### Evidence of progress

Keep **Learning → Practicing → Demonstrated → Repeatable** as the progress scale:

| State | Evidence required |
| --- | --- |
| Learning | The learner has engaged with the concept and recorded questions or gaps |
| Practicing | The learner attempts a relevant task with coaching and retains feedback and corrections |
| Demonstrated | The learner independently explains or performs the scoped task against agreed evidence criteria |
| Repeatable | The learner succeeds again in a changed context and explains which assumptions or controls changed |

Assess through the existing **Understand / Implement / Lead** lenses. A diagram can demonstrate understanding; it does not prove implementation. Independently explaining a product does not establish deployment skill, professional engineering experience or management responsibility.

Do not set a learner's state merely because this plan was authored or a lesson was opened. Reuse the existing practice record for: competency, source/version/date, learner response, artifact link, guided versus independent work, designed versus executed result, synthetic versus observed evidence, correction, reviewer feedback and next question. Keep personal responses and proficiency evidence out of public curriculum files.

**Advance when:** the learner explains the mechanism, applies it to the bounded case, handles one relevant failure or uncertainty, and addresses feedback independently. If the answer is already correct, use a changed assumption to check transfer instead of inventing an error. If evidence is incomplete, return to the smallest gap. A live-model benchmark requires actual authorized model runs; validating fixtures only demonstrates the evaluation procedure or data contract.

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

Use the existing practice record for this evidence. Confidence is a learner reflection, not a substitute for the progress states above.

## Weeks and deliverables

| Study block | Fundamentals and technical specifics | AWS/GCP/frontier-model connection | Proof of learning |
| --- | --- | --- | --- |
| 1 | AI/LLMs, training versus inference, token/context, embeddings, RAG, application vs model | Model host vs application host | Explain request path and annotate system diagram |
| 2 | Frontier models, versioning, tool calling, structured output, evaluation, open vs closed weights | Direct APIs, Bedrock, Vertex AI; provider/platform contracts | Rehearse the evaluation procedure with fixtures; leave real model performance unmeasured |
| 3 | Cloud compute, regions, storage, VPC, serverless, containers, shared responsibility | EC2/ECS/Lambda/S3 vs Compute Engine/Cloud Run/GKE/Cloud Storage | Diagram two deployment designs for the same task and constraints |
| 4 | Authentication vs authorization, OAuth, workload identity, least privilege, encryption and secrets | IAM/STS/Secrets Manager/KMS vs IAM/Workload Identity Federation/Secret Manager/Cloud KMS | Trace one scoped agent-to-data authorization flow |
| 5 | REST APIs, MCP servers, skills, harnesses, agent loops, policies, failure boundaries | Bedrock AgentCore components vs Vertex AI Agent Builder/ADK/Agent Engine | Design two read-only tools and permitted actions |
| 6 | Retrieval, structured outputs, source verification, retries, async work, telemetry, cost | Compare run paths for the same task and constraints on both clouds and direct provider | Fixture-only research-to-brief prototype and test criteria |
| 7 | Prompt injection, trust boundaries, unsafe tools, sandboxing, attack paths, credentials | Cloud IAM, data access, service/agent identity | Threat model the prototype and restrict two permission edges |
| 8 | Discovery, security posture, runtime enforcement, alerts, evidence and response | CloudTrail/GuardDuty/Security Hub vs Cloud Audit Logs/Security Command Center | Trace a fictional blocked export and independent verification |
| 9 | AI RMF, OWASP, governance, retention, model risk, false positives, selection and POV metrics | Compare specialist agent-security categories to cloud-native controls | Buyer-driven scorecard, source-backed optional Bay study |
| 10 | Architecture integration, tradeoffs, risk presentation and evaluation | Direct API vs AWS vs GCP, same workload and constraints | Capstone packet and 3–5 minute technical + executive teach-backs |

## Starting checkpoint: one question at a time

Resume the current exercise before adding another. Begin this pathway with a short recall/application check against prior learning; do not automatically repeat completed AI fundamentals. The coach asks one question, waits for the learner's answer, gives focused feedback and requests a correction when needed before moving on.

First diagnostic: **In an AI research assistant, what does the model do, and what does the surrounding application do?**

If the distinction is unclear, revisit `what-is-ai` and `llms-models-inference-gateways`. Then annotate the existing architecture with the person, application/harness, model service, tool, protected resource and evidence. Show two separate paths: an inference request/response, and an application-authorized tool request/result. Do not draw a model response as automatic permission to execute a tool.

Follow-up checks, asked separately, identify what data crosses a boundary, which identity can read or change a resource, and what would prove that a tool action occurred. Reuse this diagram across the study blocks. No live tokens or deployments are needed.

## Existing sources to reuse (do not duplicate)

- Builder Academy registered lessons: `what-is-ai`, `privacy`, `llms-models-inference-gateways`, `evaluate-ai-models`, `reading-code-and-yaml`, `mcp-vs-rest-api`, `skills`, `fde-ai-agent-engineering`, `better-auth-gtm-workspace`.
- [Foundational agent-security lesson](ai-agent-security-foundations.md) and [learning roadmap](ai-agent-security-learning-roadmap.md) (current draft).
- [Agent harnesses companion](ai-agent-harnesses.md); [Identity across channels](identity-across-channels.md).
- [Stack Atlas AWS 8-module curriculum](https://github.com/heyfunwhoa/security-market-map/blob/main/docs/market-research/aws-security-learning-curriculum-2026-11.md) and Cedar Ridge synthetic learning scenario; these are research/prototype materials, not complete registered Academy courseware.
- [Frontier model evaluation contract](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/architecture/ADR-005-frontier-model-contracts.md), which is proposed and fixture-only.
- [Stack Atlas AI agent runtime category](https://github.com/heyfunwhoa/security-market-map/blob/main/context/categories/agentic-runtime.md) and adjacent MCP, governance, model APIs and inference-platform categories.
- [Bay optional product case study](products/bay/README.md), only after general concepts.

## Primary documentation to consult when starting the relevant week

These are reading pointers, not freshly verified feature claims. For claims drawn from them, record the publisher, exact support, actual inspection date (or null), confidence, limitations, rights status and review trigger in the existing source record. This framework update does not certify provider features or model rankings.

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

- **At the beginning of each study block:** up to three recall questions from the previous block, asked one at a time; if concepts aren't clear, repeat the relevant 20-minute lesson before proceeding.
- **At the end:** explain a diagram, answer one applied scenario and list unknowns.
- If already comfortable with a topic, skip repeated reading but **complete the applied exercise**.
- During intensive job-interview weeks, use the 90-minute minimum version (read 20, diagram 30, teach-back 15, review 25); keep the same sequence rather than restarting.
- No mandatory paid cloud accounts or certifications. Hands-on cloud provisioning requires separate account, budget, deletion and security controls.
- Week 10 is successful when a reader can distinguish the model, application, infrastructure and security owners, verify whether an agent action actually happened, and discuss evidence and business tradeoffs without claiming unsupported product capabilities.

## Implementation boundary

This is a written learning framework and study plan. The pathway configuration is proposed in draft PR #496 and reuses existing lesson slugs; this does not establish a published path, rendered roadmap link or live progress tracking. Any new interactive lab, GCP comparative lesson, live model evaluation or publication requires its existing authoring, verification and approval gates.

