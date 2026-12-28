# Bay product study: Discovery and AI security posture

**Builder Academy / Product study / Bay | Beginner–Intermediate | 25 minutes | Draft, not published**

## Your goal

Explain why security needs to inventory agents and the permissions they hold before applying runtime policy. Distinguish **discovery**, **risk assessment** and **remediation**.

## Discover: What exists?

An agent inventory answers which AI agents, extensions, skills, MCP servers and models are present, where they operate and which user or workload owns them. A useful inventory also maps **access edges**, such as agent → MCP server → CRM → objects. Visibility is not the same as preventing access.

Bay says it inventories these components across endpoints and cloud environments and maps relationships in a contextual entity graph. These are claims from Bay's public platform description; actual coverage needs to be tested.

## Posture: How is it configured?

**Security posture** means the state of a system's settings and access compared with a desired baseline. For AI agents, this can include:
- **Sandbox disabled:** the agent may have more direct system access than intended.
- **Bypass-permissions mode:** an approval step is skipped.
- **Overbroad tool scope:** a read-only research task has write/export rights.
- **Secrets reachable:** agent tooling can read tokens, SSH keys or cloud credentials.
- **Toxic combination:** an agent can both read secrets and send content externally. Each permission can be reasonable in isolation, while the combination creates a dangerous path.

Bay describes identifying risky configurations, toxic combinations and reachable credentials and offering remediation and policy actions. Distinguish **finding detected**, **policy applied**, **access actually removed** and **subsequent re-scan confirmed**.

## A fictional investigation

A coding assistant is installed on a developer laptop and connected to a project-management MCP server. A config file readable by the assistant contains a personal access token with write access to customer records, and the assistant has unrestricted network egress.

| Evidence | Interpretation | Action / proof |
| --- | --- | --- |
| Agent and MCP server detected | Inventory exists | Confirm ownership, version and surface |
| Token readable to agent | Potential exposure | Limit local readability, rotate if exposure requires it, check usage |
| CRM token has write privileges | Excessive authority for coding task | Scope to necessary operations; independently confirm server-side authorization |
| Network egress allowed | Possible external destination | Set permitted destinations and test a denied case |
| Dashboard says 'resolved' | UI status only | Verify real settings, active tokens, denial logs and re-scan |

**Do not confuse** removing a credential from a config file with revoking it at the provider. Revocation proof and recovery proof are separate.

## Knowledge check

**Question:** The agent can read a credential and access the internet. What makes this different from two isolated findings?

A. The combined path could enable exfiltration, so relationships and context change the risk.  
B. Every internet connection is malicious.  
C. A valid credential means the agent is authorized to do anything.

**Answer:** A.

## Practice (synthetic)

Make a four-node access graph: agent, MCP server, secret, external API. Draw read/write/execute edges and mark the minimum permission to accomplish 'summarize open issues'. Identify two unnecessary edges and show how you would verify they were removed. No real customer information or tokens.

## Buyer questions

Ask which install types and versions Bay detects, how often inventory refreshes, how secrets are handled, whether remediation can be reversed, how identity is attributed, and where coverage gaps remain. Do not assume '100% discovered' marketing is a measured guarantee for all environments.

## Sources

- https://www.bay.io/ai-security-posture
- https://www.bay.io/platform
- https://www.bay.io/platform/ai-endpoint-security

[Back to curriculum](README.md) · [Next: runtime and investigations](03-runtime-and-investigation.md)
