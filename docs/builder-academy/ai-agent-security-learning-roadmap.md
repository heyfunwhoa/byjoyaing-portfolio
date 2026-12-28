# AI Systems, Cloud & Security: learning roadmap

**Builder Academy · Vendor-neutral curriculum · Beginner to applied | Draft / review only**

**Draft pathway ID:** `ai-systems-cloud-security`. PR #496 proposes an entry under More paths using existing lesson slugs and preserving the four featured choices. This is source configuration, not verified live navigation. AWS/GCP comparisons and product chapters are draft companions; a rendered roadmap link and completed new lessons are not established.

**Use the [learning framework and 10-week study plan](ai-systems-cloud-security-10-week-study-plan.md#learning-framework)** for competency outcomes, exercises and evidence checks. Apply Learn / Use / Build / Evaluate / Govern / Lead to each topic and record Learning / Practicing / Demonstrated / Repeatable only when learner evidence supports it. Week numbers are flexible study blocks; preserve the learner's current checkpoint and existing capstone.

## Intent

Learn the **fundamental architecture** of AI systems before studying the **security controls** and then examining **specific vendors**. This roadmap is not a new top-level Stack Atlas category or a separate Academy app. Reuse existing catalog lessons and market taxonomy; add standalone lessons only when coverage is genuinely missing.

Every module follows one educational structure: **plain-English explanation → anatomy/architecture → core vocabulary → safe fictional scenario → knowledge check → practical mini-lab → how to evaluate a product → source links and limitations**.

## Stage 1: Understand the architecture

| Sequence | Question | Existing Academy coverage | Additional depth to author |
| --- | --- | --- | --- |
| 1. Models and applications | What is a model vs an application? | `what-is-ai`; `llms-models-inference-gateways` | Inference requests and boundaries |
| 2. Agents and harnesses | What makes software agentic? | `fde-ai-agent-engineering`; [agent harness companion](ai-agent-harnesses.md) | Single-agent lifecycle with tool trace |
| 3. APIs, MCP and skills | How do agents connect to the world? | `mcp-vs-rest-api`; `skills` | Compare direct API, MCP tool and skill |
| 4. Files, cloud and runtimes | Where do agents run and what can they reach? | `reading-code-and-yaml`; `database-branching-recovery` | Endpoint vs SaaS vs cloud/runtime example |

**Checkpoint:** Diagram the person, application/harness, model service, tool/MCP and resource. Distinguish the inference request/response from the application-authorized tool request/result; a model proposal is not permission to execute. Explain identity, credentials and authorization at each relevant boundary.

## Parallel learning lane: AWS, Google Cloud and frontier models

**Do not treat cloud platforms and model providers as alternative names for the same layer.** Learn one reusable architecture concept, then compare how AWS and Google Cloud implement it. A model provider may serve inference directly or through a cloud AI platform. Reuse the existing Academy model lessons and Stack Atlas AWS research; the GCP side needs a comparable instructional module before it can be described as complete.

| Shared concept | AWS example | Google Cloud example | Frontier-model/provider question | Safe learner output |
| --- | --- | --- | --- | --- |
| Cloud foundation | Accounts, Regions, VPC, ECS/Lambda | Projects, Regions, VPC, Cloud Run/GKE | Where does the application run versus the model? | Draw a request path with ownership boundaries |
| Machine identity | IAM role, STS, workload credentials | IAM service account, Workload Identity Federation | Which principal invokes the model and tools? | Trace a least-privilege request |
| Storage and secrets | S3, Secrets Manager, KMS | Cloud Storage, Secret Manager, Cloud KMS | What information is sent to a model provider? | Data-flow and classification worksheet |
| Model access | Bedrock and direct model APIs | Vertex AI and direct model APIs | Which model, exact version, provider, region and contractual terms? | Compare deployment routes without ranking quality |
| Agent construction | Bedrock AgentCore / supported agent tooling | Vertex AI Agent Builder / Agent Engine offerings (verify current naming and support) | What is model vs orchestration vs tool runtime? | Synthetic agent-tool sequence |
| Monitoring and security | CloudTrail, GuardDuty, Security Hub | Cloud Audit Logs, Security Command Center | What is logged by app, cloud and model provider? | Separate action attempt, authorization, output and effect |
| Evaluation and governance | AI-specific evaluation, IAM and customer governance controls | Model/agent evaluation and Google Cloud security controls | Compare grounding, reasoning, latency, cost, safety and data handling | Versioned, fixture-based evaluation scorecard |

**Frontier models** here means highly capable, actively developed general-purpose models. It is not a certified security class or proof of superiority. Explain training, inference, context windows, tool use, multimodality, model versions, prompt caching, direct API vs gateway vs managed cloud platform, and provider data policies. Compare **OpenAI, Anthropic and Google** through vendor-neutral criteria, never a stale unsourced leaderboard. Include open-weight versus closed-weight hosting as a separate decision.

**Recommended learning progression:** Start from the existing `llms-models-inference-gateways` and `evaluate-ai-models` lessons. Use one fictional research agent and compare (1) direct provider API, (2) AWS-hosted application invoking Bedrock and (3) GCP-hosted application invoking Vertex AI. Maintain the *same task, permissions and evaluation criteria* and annotate architecture differences. No accounts, cloud resources, chargeable inference or live credentials required.

### Existing sources and authority boundaries

- [AWS security learning curriculum in Stack Atlas](https://github.com/heyfunwhoa/security-market-map/blob/main/docs/market-research/aws-security-learning-curriculum-2026-11.md) has eight proposed modules and a Cedar Ridge synthetic learning scenario. Stack Atlas's `/learn` route also has an AWS foundations course. These are reference/prototype lessons, not proof Builder Academy has a complete registered AWS track.
- [AWS re:Invent 2026 product map](https://github.com/heyfunwhoa/security-market-map/blob/main/docs/market-research/aws-reinvent-2026-security-product-map.md) supplies dated cloud security and agent product research. Revalidate capabilities and service status when converting to learner-facing content.
- [Builder Academy: LLMs, models, inference and AI gateways](llms-models-inference-gateways.md) already teaches provider/model/application distinctions and evaluation basics.
- [Technical Docs Platform: frontier-model contract](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/architecture/ADR-005-frontier-model-contracts.md) proposes versioned metadata, citations and fixture-only model evaluation. Do not duplicate a model registry in Academy.
- **GCP gap:** The inspected repositories contain relevant Google Cloud IAM, secrets, security and Vertex references, but no parallel eight-module instructional curriculum was verified. Draft the GCP counterpart by matching concepts and assessments, not copying AWS-specific service definitions.

**Completion evidence:** A learner can diagram and explain a fictional AI agent built using direct provider access, AWS and GCP; identify the governing human/workload identity, service/provider trust boundary, data flows, logging source, model-version evidence and limits of each security control.

## Stage 2: Understand the security problem

Start with [Securing AI agents: from first principles](ai-agent-security-foundations.md).

| Sequence | Topic | Specifics to learn | Transfer exercise |
| --- | --- | --- | --- |
| 5 | Agent discovery and ownership | Shadow AI, inventory, users, plugins, tools, MCP servers, skills and asset graphs | Inventory a fictional coding environment |
| 6 | Identity and delegated authority | Human vs workload identities, OAuth, service accounts, scopes, JIT permissions, NHI | Trace a delegated token and resource permissions |
| 7 | Security posture and exposures | Excessive privilege, disabled sandbox, secrets exposure, toxic permission combinations | Draw a reachable attack path |
| 8 | Prompt injection and trust boundaries | Untrusted content, tool poisoning, instruction hierarchy, data exfiltration | Identify hostile instructions in a synthetic document |
| 9 | Runtime policy and enforcement | Enforcement points, allow/ask/deny/steer, approvals, fail-open vs fail-closed, bypass | Decide which synthetic tool calls should execute |
| 10 | Detection, response and evidence | Session traces, attribution, telemetry, independent proof, containment and recovery | Correlate policy event with application/API log |
| 11 | Governance and evaluation | Control ownership, data retention, policy changes, AI RMF, OWASP, red teaming, false positives | Build a tiny safe POV scorecard |

**Checkpoint:** Explain why discovery is not enforcement, permission is not intent, a policy decision is not a verified outcome, and revocation is not full recovery.

## Stage 3: Specific technical deep dives

These are **optional modules**, not prerequisites for all learners.

- **MCP security:** Server trust, tools and resources, connector scopes, gateway vs agent-hook enforcement and blind spots.
- **Agent identity / NHI:** Delegation chains, workload identity federation, token issuance and tool-level authorization.
- **Endpoint coding agents:** Local file access, CLI execution, secrets reachable on developer machines, sandbox boundaries.
- **Cloud-hosted agents:** Service roles, workload/network boundaries, AWS/GCP IAM, logging and deployment permissions.
- **AI application security:** Prompt injection, retrieval boundaries, output handling, model-facing guardrails.
- **Agent detection and response:** Evidence chain, alert investigation, isolation, credential revocation and recovery proof.
- **AI governance:** Ownership, inventory, human approval, evaluation, assurance and documented policy exceptions.

## Stage 4: Product studies, beginning with Bay

Product examples must come **after** the relevant concept. Use [Bay's optional product study](products/bay/README.md) to map claimed features to discovery, posture and runtime enforcement. Add other companies only with sources and a distinct educational comparison.

Use the **existing Stack Atlas categories**, not a new vendor category:

| Existing Stack Atlas category | Covers |
| --- | --- |
| [Agentic runtime enforcement](https://github.com/heyfunwhoa/security-market-map/blob/main/context/categories/agentic-runtime.md) | Evaluate/control live agent actions |
| [MCP and tool security](https://github.com/heyfunwhoa/security-market-map/blob/main/context/categories/mcp-security.md) | MCP server, tool and connector protections |
| [AI application security](https://github.com/heyfunwhoa/security-market-map/blob/main/context/categories/ai-application-security.md) | Attacks and misuse against AI applications |
| [AI governance](https://github.com/heyfunwhoa/security-market-map/blob/main/context/categories/ai-governance.md) | Inventory, ownership, audit and policy |
| Related identity, data, red-teaming and AI gateway categories | Cross-links; do not force them into runtime enforcement |

**Canonical responsibilities:** Builder Academy teaches concepts and exercises. Stack Atlas owns category definitions, vendor catalog, positioning, source evidence and changes over time. A product study may cite Stack Atlas but should not fork its mutable data into a second product database.

## Stage 5: Practice and GTM transfer

Use one **fictional agent** across the sequence: a research assistant reads public pages and drafts a CRM summary. Progressively add a malicious source document, overbroad CRM token, sandbox-disabled coding worker and an unsafe export attempt.

1. Draw the architecture and trust boundaries.
2. Identify unnecessary permission edges.
3. Choose preventive vs detective controls and find their enforcement points.
4. Reconstruct whether a tool action actually ran.
5. Design a synthetic proof-of-value: coverage, action blocking, false positives, user friction, latency, evidence, deployment prerequisites and gaps.
6. Explain it in two registers: a 60-second executive buyer summary and a 5-minute technical walkthrough.

## Build and publication gates

- Reuse existing lessons first and link their canonical slugs.
- Draft missing modules separately; avoid adding eleven nearly duplicate catalog cards.
- Label vendor claims as vendor claims, distinguish them from observed validation, and source time-sensitive statements.
- No production secrets, customer assets, exploit demonstrations, external API mutations, or paid calls in learner exercises.
- Review lesson navigation, mobile, accessibility, existing tests, and the existing publication contract before catalog registration.
- Do not claim merged or live until merge, deployment and route verification.

