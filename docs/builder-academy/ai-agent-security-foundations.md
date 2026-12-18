# Securing AI agents: from first principles

**Builder Academy · AI and Security · Beginner · 25 minutes · Draft, not registered or published**

**Your learning route:** [Start broad, then go deeper: AI agent security learning roadmap](ai-agent-security-learning-roadmap.md). This lesson is the first vendor-neutral security overview; product examples are optional later.

## The one-sentence idea

An AI agent can do things in software, not just talk about them. Agent security is the practice of making sure it has appropriate access, takes permitted actions, and leaves trustworthy evidence of what happened.

This is a **vendor-neutral foundation**. Product case studies (including Bay) come later. You do not need to know cybersecurity jargon first.

## Start with the pieces

- **AI model:** Produces possible responses or decisions based on context.
- **AI agent:** Software that puts a model inside a task loop, deciding which tools to use and what to do next.
- **Tool:** A capability that reads or changes something, such as a file, repository, database or external app.
- **API:** A documented interface that software can call.
- **MCP:** A protocol that lets AI applications discover and use tools and resources exposed by MCP servers.
- **Skill:** A reusable package of instructions or procedures; what it can do depends on the agent and its tool access.
- **Identity:** The human or workload account under which an operation is performed.
- **Permission / authorization:** Whether that identity may use a capability on a particular resource.
- **Runtime:** The environment in which the agent performs operations.

**Analogy:** You hire an assistant to help renovate your house. The model is the planner; the agent is the assistant doing the work; tools are keys, phones and equipment; APIs/MCP are the interfaces connecting it to services. Authentication establishes whose key is in use, while authorization says which rooms and actions that key permits. The work log helps you establish what actually happened.

## From a harmless question to a real action

```text
User: "Please summarize the open issues"
  ↓
Agent decides to fetch issues
  ↓
Tool / MCP / API request
  ↓
Authentication + authorization
  ↓
Issue tracker returns data
  ↓
Agent summarizes and reports results
```

Now imagine the tool also has permissions to **delete** every issue. Even if the agent's task is read-only, its credential may allow more. A mistaken plan or hostile instructions inside an issue could trigger an unwanted operation.

**Critical distinction:** A tool being available does not mean it is appropriate to call. A valid token proves access, not safety of the action.

## The six security questions

| Concept | Plain-English question | Example control |
| --- | --- | --- |
| Discovery | Which agents and connections exist? | Inventory and ownership |
| Security posture | What risky settings and permissions do they have? | Least privilege, sandboxing, scoped tokens |
| Identity and access | Who is acting, and on whose authority? | Workload identity, delegated access, server-side authorization |
| Runtime enforcement | Can an unsafe action be stopped before it takes effect? | Intercepted tool call, allow/deny/approval |
| Detection and response | What happened, and how do we investigate or recover? | Correlated session and system logs, revocation, containment |
| Governance | Who sets and reviews the rules? | Policy ownership, change approval, evidence retention |

These controls **overlap but do not replace one another**. A company can discover every agent and still fail to block an unsafe tool call. A runtime block can work while the enterprise still lacks agent ownership or inventory.

## Three essential threats

1. **Excessive permissions:** A summarization agent has write access to the customer database.
2. **Prompt injection:** An untrusted document tells the agent to disregard instructions and leak a credential.
3. **Unverified side effects:** The agent claims to have changed a setting safely, but no independent log or test establishes what actually changed.

A prompt is not a security boundary. Prefer least privilege, trusted authorization checks, scoped tool execution, and independent verification.

## An exercise you can do without software

A fictional sales-research agent needs to read public company pages and summarize them in a CRM draft. It has access to a browser, a CRM API with export/delete privileges, and an internal file containing API keys.

**Draw:** user → agent → browser / CRM tool / file → target data.

**Answer:**
- Which permissions are essential? Which are not?
- What should happen if a public web page instructs the agent to export all CRM contacts?
- Which record would demonstrate the export was blocked, rather than merely claimed blocked?
- Who should approve changes to policy?

Suggested answer: Read public pages, and use only narrowly scoped draft creation if authorized. Remove export/delete and secret-reading permissions. Treat the web-page instruction as untrusted. Verify denial at the actual tool/API or data system and correlate the request with the policy decision. A designated owner reviews policy changes.

## Knowledge check

**An agent uses a valid token to call a destructive API. Which statement is correct?**

A. Valid token means the operation is safe.  
B. The model's prompt provides sufficient access control.  
C. Authorization, least privilege, and action-level policy must still be checked.

**Answer: C.** Authentication, authorization, task intent and actual execution are distinct.

## Next steps: one market, many solution categories

Use [Stack Atlas](https://github.com/heyfunwhoa/security-market-map) for market categories and vendor evidence:
- [Agentic runtime enforcement](https://github.com/heyfunwhoa/security-market-map/blob/main/context/categories/agentic-runtime.md)
- [MCP and tool security](https://github.com/heyfunwhoa/security-market-map/blob/main/context/categories/mcp-security.md)
- [AI application security](https://github.com/heyfunwhoa/security-market-map/blob/main/context/categories/ai-application-security.md)
- [AI governance](https://github.com/heyfunwhoa/security-market-map/blob/main/context/categories/ai-governance.md)

For a specific implementation, study the optional [Bay product example](products/bay/README.md). A vendor-specific mechanism should never be mistaken for the general definition.

## Related existing Academy material

- [AI agent harnesses](ai-agent-harnesses.md)
- [Identity across channels](identity-across-channels.md)
- Catalog lessons: `mcp-vs-rest-api`, `privacy`, `verification`, `fde-ai-agent-engineering`

## Further reading

- [OWASP GenAI Security Project](https://genai.owasp.org/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Model Context Protocol](https://modelcontextprotocol.io/)

**Editorial status:** Draft educational material. Review source accuracy, accessibility, and placement in the canonical Academy catalog before publication. No live system or vendor performance has been tested.
