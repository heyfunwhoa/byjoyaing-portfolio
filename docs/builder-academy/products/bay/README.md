# Bay Security: Product case study

**Builder Academy / Product studies | Beginner → Intermediate | Draft for review | Verified against public vendor pages December 13, 2026**

**Start with the vendor-neutral [Securing AI agents: from first principles](../../ai-agent-security-foundations.md) lesson.** This product case study is an optional next step, not the entry point to the topic.

This is an independent, educational product study of [Bay](https://www.bay.io/), not an endorsement, customer deployment, hands-on verification of product claims or official Bay training. Keep product-specific assertions attributed to Bay. Do not represent this draft as published in the Builder Academy lesson catalog.

## Applying the general concepts to Bay

An AI model proposes text or actions. An AI agent uses a model, instructions, tools, permissions and a runtime to take steps. Security must protect **what the agent can discover, access, change and send**, not just the prompt.

Bay describes a control plane for AI agents, MCP servers, plugins and skills across devices, browsers and cloud environments. Its public product story groups into **discovery**, **posture**, and **runtime enforcement**. The product also describes Lighthouse policy building, investigation, and session attribution.

## Learning sequence

1. [Meet Bay: agent security from zero](01-bay-agent-security-basics.md) (20 min). Model vs agent; tools/MCP; agent vs human identities; shadow AI; where Bay fits.
2. [Discovery and AI security posture](02-discovery-and-posture.md) (25 min). Agent inventory, access graph, secrets, excessive permissions, sandboxing, toxic combinations.
3. [Runtime guardrails and incident investigation](03-runtime-and-investigation.md) (30 min). Allow/ask/deny/steer, session context, simulation, policy, agent attribution and evidence.

**Bridge to existing Academy content:** [AI agent harnesses](../../ai-agent-harnesses.md), [identity across channels](../../identity-across-channels.md), [reading code and YAML](../../reading-code-and-yaml.md). The registered Academy also covers `mcp-vs-rest-api`, `privacy`, `verification`, and `fde-ai-agent-engineering`. Link these rather than copying them.

## Product-to-concept map

| Bay feature (vendor-described) | Reusable technical concept | Question a buyer should ask |
| --- | --- | --- |
| AI asset discovery | Inventory, shadow IT/AI, endpoint/cloud coverage | Which devices, runtimes and agent frameworks are observed, and what is missed? |
| AI security posture management | Least privilege, secure configuration, secrets exposure, attack paths | Which findings can be verified and remediated? |
| Lighthouse | Behavior-based policy design and policy lifecycle | What data does it use, who approves policies, and how are false positives measured? |
| Runtime enforcement | Policy decision + enforcement point | Exactly which actions can be prevented, on what surfaces, with what failure behavior? |
| Investigations | Telemetry, attribution, forensics | Can analysts trace agent, human principal, token, tool, action and outcome? |

## One fictional story spanning all three lessons

An employee uses a coding agent signed in with a personal identity. The agent can call an MCP integration and read an overprivileged credential. It is then asked to publish a status report, but a retrieved document contains hostile instructions directing it to send credential material outside the company. Discovery tells us the agent and connection exist; posture explains why access is risky; runtime policy can stop or reroute the forbidden operation; forensics explains what actually happened. This is **fictional** and not a Bay performance demonstration.

## What we still need to validate

- Scope and technical architecture of coverage by OS, browser, cloud runtime, user permission and deployment mode.
- Actual behavior and false-positive rate in a controlled POV; latency and fail-open/fail-closed behavior.
- Data collection and retention, prompt redaction, metadata-only modes, regional residency, SIEM routing.
- License metric, deployment prerequisites, commercial terms and support: not established by these pages.

## Primary sources

- https://www.bay.io/
- https://www.bay.io/platform
- https://www.bay.io/ai-security-posture
- https://www.bay.io/agent-runtime-enforcement
- https://www.bay.io/ai-agent-investigation
- https://www.bay.io/platform/ai-endpoint-security

**Publishing gate:** Editorial review, technical source check, accessibility review, lesson catalog registration and deployment verification remain separate steps.
