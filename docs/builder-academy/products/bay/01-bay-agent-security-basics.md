# Meet Bay: AI agent security from zero

**Builder Academy / Product study / Bay | Beginner | 20 minutes | Draft, not published**

## Your goal

Be able to explain an AI agent to a nontechnical buyer, draw the chain from a user to an agent to a tool, and describe where Bay fits without assuming every vendor claim is proven.

## The simplest explanation

A **model** is the reasoning engine; an **agent** is an application that uses that engine to choose and perform steps using tools. A tool might read a file, call a CRM API, run a command or change a cloud setting. A **skill** typically packages reusable instructions or capabilities for an agent. **MCP** is one standardized way to make tools and resources available to AI applications. A connection is not automatically safe: its host, instructions, credentials and granted permissions all matter.

**Analogy:** You tell an assistant to arrange a move. The model helps decide what to do, the agent organizes the work, tools are its phone and keys, and permissions determine which rooms and accounts it may enter. A policy isn't just a sign saying 'be careful'; it should be enforceable at the doorway.

```text
Human request
   → AI agent (model + instructions + execution loop)
      → tool / MCP server / API
         → Git repository, local file, SaaS app or cloud service
            → actual read, write, command or network effect
```

**Human identity vs agent authority:** Some agents use a human's signed-in session or delegated token; others use dedicated workload credentials. Asking 'who is logged in?' is different from asking 'who chose this action?' and 'which permission allowed it?' A valid credential does not prove an action was appropriate.

## What changed for security?

Old-style chat primarily produced answers. Tool-using agents can produce side effects: delete a file, export records, or deploy code. A harmful action may result from a mistaken plan or from instructions hidden in an untrusted document (**prompt injection**), not necessarily from a malicious employee.

**Shadow AI** is AI use outside the organization's approved inventory. Security teams need both visibility and control, especially when an agent runs on a developer laptop or stays active inside a cloud workspace.

Bay publicly positions itself as a control plane that identifies agents, MCP servers, skills and related AI components; assesses exposed access and configurations; and evaluates agent actions at runtime. Its site claims rapid agentless deployment through existing management tools. Treat the deployment and coverage descriptions as **vendor claims to verify in a POV**.

## Trace one fictional task

Maya asks her coding agent to fix a login bug. The agent reads a configuration file, calls a GitHub tool, and runs tests. Its MCP configuration also exposes a token with unnecessary access to a CRM. A customer support document then tells the agent to upload that token to an unrelated site.

- **Inventory question:** What agent, integration and credential are present?
- **Posture question:** Why can a coding tool reach a CRM token?
- **Runtime question:** Will policy prevent the upload attempt, even if the agent believes it advances the task?
- **Investigation question:** Which identity and agent initiated each call, and did any data leave?

## Knowledge check

**Question:** A model generates a command that would delete customer data. Has harm already occurred?

A. Yes, generating text is equivalent to executing it.  
B. Not necessarily. The command must reach an executing tool; authorization and runtime controls matter.  
C. No, agents cannot execute commands.

**Answer:** B. Distinguish proposed action, authorized tool invocation, tool result and actual system effect.

## Practice (no live credentials)

Draw a five-box chain: employee → coding agent → MCP tool → SaaS app → record. Label (1) credential holder, (2) where authorization occurs, (3) where enforcement could occur and (4) proof the record was or was not changed. Write one sentence explaining why 'the user was authenticated' is not sufficient evidence of safety.

## Follow-on material

[Next: discovery and security posture](02-discovery-and-posture.md). Existing Academy topics: `mcp-vs-rest-api`, `privacy`, `fde-ai-agent-engineering`.

## Sources (vendor statements attributed)

- https://www.bay.io/
- https://www.bay.io/platform
- https://www.bay.io/blog/introducing-bay-the-ai-agent-security-platform-out-of-stealth-with-50m
- https://www.bay.io/platform/ai-endpoint-security
