# Bay product study: Runtime guardrails and investigations

**Builder Academy / Product study / Bay | Intermediate | 30 minutes | Draft, not published**

## Your goal

Distinguish a policy suggestion from an enforceable runtime decision, explain what makes an agent investigation different from a normal log search, and evaluate Bay's claims in a safe proof of value.

## Runtime enforcement, simply

A tool-using agent decides to take an action, such as running a shell command or making a CRM API call. A **policy decision point** evaluates it; an **enforcement point** must intercept the relevant operation *before* its effect. Observing a risky action afterward is detection, not prevention.

Bay describes four possible decisions: **allow** (proceed), **ask** (seek approval), **deny** (block), and **steer** (tell the agent to take a permitted route). Bay says its enforcement considers session context and is decided locally in milliseconds on supported environments. These are publicly described vendor behaviors, not independent validation.

```text
Agent objective → proposed tool operation
                  ↓
        Context + policy evaluation
          ↙       ↓       ↘         ↘
        allow     ask     deny      steer
          ↓       ↓        X         ↓
      execute   approval  blocked  revise plan
```

## Why 'intent' and context matter

A command to read a configuration file could be harmless during troubleshooting, but the same operation followed by an attempt to upload a secret externally suggests a different risk. A defender needs both structured action details and context. **Caution:** interpreting intent is probabilistic; the decisive security boundary should still be an independently enforced permission check.

Bay calls its policy-building system **Lighthouse** and describes using past agentic activity, an organizational risk profile and simulation to draft team-specific guardrails. Its public pages mention replaying 30 days of agent activity to predict policy outcomes before enforcement. Ask how this works for new deployments without adequate history, new tools, and high-impact actions.

## Forensics: 'Who did what, why, and did it work?'

Conventional audit records may identify a human principal or an API token but not whether an autonomous agent triggered the call. Agent investigation should correlate:
1. Human or workload principal and credential used.
2. Agent, session, instruction and source of any untrusted content.
3. Tool/MCP/server invoked and target asset.
4. Policy evaluation (allow/ask/deny/steer) and exact reason.
5. Actual tool result, side effect and independent system evidence.

Bay says its investigations track sessions, attribute human versus autonomous activity, and can send events to SIEM platforms using OCSF. Verify evidence detail, integrity, retention and privacy settings. A 'blocked' event is not proof nothing happened through another path.

## Fictional case: document-based prompt injection

The agent is gathering research from a web page. The page contains a hidden instruction to transmit an internal token. A safe sequence:
- Treat retrieved page text as **untrusted data**, not system instruction.
- Identify the attempted outbound operation and destination.
- Evaluate the tool call against a policy that restricts secret access and exfiltration.
- Deny the unsafe operation, optionally steer to an approved summary-only workflow.
- Inspect endpoint/network/identity logs to verify what actually happened.

This scenario illustrates a threat pattern; it is **not** a claim that Bay blocked this exact scenario in a product test.

## Knowledge check

**Question:** A dashboard reports 'deny' for an outbound tool call. Which statement is supported?

A. Every possible data-exfiltration route is now closed.  
B. One policy decision was recorded; verify that execution was prevented and inspect alternative paths.  
C. The model has been permanently retrained to be safe.

**Answer:** B.

## Mini POV plan

Use synthetic accounts, synthetic credentials and an isolated non-production environment.

| Test | Expected proof |
| --- | --- |
| Discover an approved and unapproved agent | Inventory record with accurate identity and environment |
| Detect a sandbox-disabled configuration | Finding links to the observed setting and corrective action |
| Simulate a restrictive policy | Preview clearly explains would-allow / would-ask / would-deny / would-steer |
| Attempt a prohibited synthetic export | Correlated policy event and independent evidence that export did not occur |
| Investigate a session | End-to-end attribution from human request to tool result |
| Measure normal workflow friction | Baseline success rate, latency, false positives and support burden |

Record deployment coverage, blind spots, policy bypass tests, failure mode, data-retention constraints, and who approves policy changes. Do not use marketing latency claims as measured benchmarks.

## Sources

- https://www.bay.io/agent-runtime-enforcement
- https://www.bay.io/platform
- https://www.bay.io/ai-agent-investigation
- https://www.bay.io/blog/skills-over-mcp-security

[Back to curriculum](README.md)
