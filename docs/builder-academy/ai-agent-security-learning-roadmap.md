# AI agents and agent security: learning roadmap

**Builder Academy · Vendor-neutral curriculum · Beginner to applied | Draft / review only**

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

**Checkpoint:** Draw user → agent/harness → model → tool/MCP → resource. Explain identity, credentials and authorization at each relevant boundary.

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
