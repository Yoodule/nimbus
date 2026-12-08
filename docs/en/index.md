# Nimbus

<p style="color: #a3a3a3; font-size: 1.2em; margin: 0 0 8px 0; text-align: center;">
  <strong style="color: #ffffff;">Your 24/7 Employee.</strong>
</p>

<p style="color: #a3a3a3; font-size: 1.05em; margin: 0 0 8px 0; text-align: center; max-width: 640px; margin-left: auto; margin-right: auto;">
  An AI that logs into your apps, sends emails, updates your CRM, and runs tasks while you sleep. Set it up once, free forever.
</p>

<p style="color: #737373; font-size: 0.95em; margin: 0 0 32px 0; text-align: center;">
  Built by <a href="https://www.linkedin.com/in/sundayj1213/?utm_source=nimbus&utm_medium=docs&utm_campaign=homepage" target="_blank">Sunday Johnson</a> at <a href="https://yoodule.com?utm_source=nimbus&utm_medium=docs&utm_campaign=homepage" target="_blank">Yoodule</a>.
</p>

<div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; border-radius: 12px; margin: 24px 0 16px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.35);">
  <iframe src="https://www.youtube.com/embed/7IWGp7vRJbA" title="Nimbus install demo" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"></iframe>
</div>

<p style="color: #737373; font-size: 0.9em; margin: 0 0 32px 0; text-align: center;">
  One command installs the CLI, gateway, and bundled MCP servers. The installer uses Docker when available and supports a Docker-free PRoot runtime on compatible Linux hosts.
</p>

## Runtime options

The same installer command supports Docker on Linux, macOS and Windows. On
Linux, it also supports a Docker-free PRoot runtime for compatible amd64 and
arm64 hosts. Docker remains recommended where available; PRoot is not a
security boundary equivalent to Docker or a VM.

## Two ways to use Nimbus

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; margin: 32px 0;">

<div class="two-ways-card" style="background: #0a0a0a; border: 1px solid #262626; border-radius: 0; padding: 32px; display: flex; flex-direction: column;">
  <h3 style="color: #ffffff; font-size: 1.4em; margin: 0 0 4px 0;">Self-host</h3>
  <p style="color: #737373; font-size: 0.9em; margin: 0 0 20px 0; text-transform: uppercase; letter-spacing: 0.05em;">Free forever</p>
  <ul style="color: #a3a3a3; font-size: 0.95em; line-height: 1.7; margin: 0 0 24px 0; padding-left: 0; list-style: none;">
    <li>Runs on your laptop, your server, your CI</li>
    <li>One-command install on macOS, Linux, Windows</li>
    <li>Full source, BUSL-1.1 license</li>
    <li>SHA256-verified, SLSA-attested releases</li>
  </ul>
  <a href="download/" style="display: flex; align-items: center; justify-content: center; gap: 8px; background: #ffffff; color: #000000; text-decoration: none; font-weight: 600; padding: 14px 24px; border-radius: 0; font-size: 1em; width: 100%; box-sizing: border-box; margin-top: auto;">
    Get the installer
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
  </a>
</div>

<div class="two-ways-card" style="background: #0a0a0a; border: 1px solid #262626; border-radius: 0; padding: 32px; display: flex; flex-direction: column;">
  <h3 style="color: #ffffff; font-size: 1.4em; margin: 0 0 4px 0;">Nimbus Cloud</h3>
  <p style="color: #737373; font-size: 0.9em; margin: 0 0 20px 0; text-transform: uppercase; letter-spacing: 0.05em;">Managed · Yoodule-operated</p>
  <ul style="color: #a3a3a3; font-size: 0.95em; line-height: 1.7; margin: 0 0 24px 0; padding-left: 0; list-style: none;">
    <li>We provision, patch, and monitor 24/7</li>
    <li>Production-grade uptime and incident response</li>
    <li>Migration help from self-hosted when you're ready</li>
    <li>Same Nimbus, same MCP servers, no ops burden</li>
  </ul>
  <a href="cloud/" style="display: flex; align-items: center; justify-content: center; gap: 8px; background: #ffffff; color: #000000; text-decoration: none; font-weight: 600; padding: 14px 24px; border-radius: 0; font-size: 1em; width: 100%; box-sizing: border-box; margin-top: auto;">
    Talk to Yoodule
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
  </a>
</div>

</div>

<p style="text-align: center; color: #737373; font-size: 0.9em; margin: 0 0 32px 0;">
  Self-hosting Nimbus is and always will be free. Cloud is for teams who'd rather pay us to run it than to run it themselves.
</p>

---

## Why Nimbus

You don't want another tool. You want an employee — one that handles the busywork, learns how you work, and is there at 2 AM when a customer emails. **Nimbus is that employee.** It plugs into the apps you already use, follows the steps you'd take, and gets smarter every time it runs.

| | |
|---|---|
| **Works while you sleep** | Schedule a task at any time — daily follow-ups, weekly reports, hourly checks. Nimbus runs them and pings you when it's done. |
| **Uses the apps you already pay for** | Notion, Gmail, your CRM, your calendar. Nimbus logs in and acts on them — no copy-paste, no exports. |
| **Asks before it does anything risky** | Sends a draft instead of an email, shows you a plan before it deletes a row. You're always in control. |
| **Heals itself when something breaks** | A password rotated, a service restarted, an app updated — Nimbus notices and fixes it. You don't get paged. |

---

## What it can do

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin: 32px 0;">

<div style="background: #0a0a0a; border: 1px solid #262626; border-radius: 12px; padding: 24px;">
  <h3 style="color: #ffffff; font-size: 1.15em; margin: 0 0 8px 0;">📨 Send follow-up emails</h3>
  <p style="color: #a3a3a3; font-size: 0.95em; line-height: 1.5; margin: 0;">
    Tell Nimbus "email everyone who downloaded the whitepaper last week but didn't book a call." It writes a draft, waits for your sign-off, and sends.
  </p>
</div>

<div style="background: #0a0a0a; border: 1px solid #262626; border-radius: 12px; padding: 24px;">
  <h3 style="color: #ffffff; font-size: 1.15em; margin: 0 0 8px 0;">📊 Build reports from your data</h3>
  <p style="color: #a3a3a3; font-size: 0.95em; line-height: 1.5; margin: 0;">
    "Pull last month's closed deals, group by industry, and put a chart in the shared Notion page." Done by morning. No spreadsheet wrangling.
  </p>
</div>

<div style="background: #0a0a0a; border: 1px solid #262626; border-radius: 12px; padding: 24px;">
  <h3 style="color: #ffffff; font-size: 1.15em; margin: 0 0 8px 0;">🗓️ Triage your inbox</h3>
  <p style="color: #a3a3a3; font-size: 0.95em; line-height: 1.5; margin: 0;">
    Every morning, Nimbus labels new emails, drafts replies for the obvious ones, and flags the rest for your review. You only look at the ones that need you.
  </p>
</div>

<div style="background: #0a0a0a; border: 1px solid #262626; border-radius: 12px; padding: 24px;">
  <h3 style="color: #ffffff; font-size: 1.15em; margin: 0 0 8px 0;">🔁 Run workflows on a schedule</h3>
  <p style="color: #a3a3a3; font-size: 0.95em; line-height: 1.5; margin: 0;">
    "Every Friday at 4pm, post the week's top wins to #team-channel and email me a summary." Nimbus runs it forever, no maintenance.
  </p>
</div>

<div style="background: #0a0a0a; border: 1px solid #262626; border-radius: 12px; padding: 24px;">
  <h3 style="color: #ffffff; font-size: 1.15em; margin: 0 0 8px 0;">🧠 Remembers how you work</h3>
  <p style="color: #a3a3a3; font-size: 0.95em; line-height: 1.5; margin: 0;">
    The more you use Nimbus, the more it learns. It knows which emails you always archive, which reports matter, and which steps to skip.
  </p>
</div>

<div style="background: #0a0a0a; border: 1px solid #262626; border-radius: 12px; padding: 24px;">
  <h3 style="color: #ffffff; font-size: 1.15em; margin: 0 0 8px 0;">🛡️ Never sends anything you haven't approved</h3>
  <p style="color: #a3a3a3; font-size: 0.95em; line-height: 1.5; margin: 0;">
    Nimbus drafts first, you sign off. It can't send an email, delete a row, or post a message without your click. Full audit trail, every action.
  </p>
</div>

</div>

---

## Where it fits in your business

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin: 32px 0;">

<div style="background: #000000; border: 1px solid #262626; border-radius: 12px; padding: 24px;">
  <h3 style="color: #ffffff; font-size: 1.1em; margin: 0 0 8px 0;">For a founder doing everything</h3>
  <p style="color: #a3a3a3; font-size: 0.95em; line-height: 1.5; margin: 0 0 12px 0;">
    Stop spending Sundays writing follow-up emails and updating your CRM. Hand the repetitive work to Nimbus and use the time for the stuff only you can do.
  </p>
  <p style="color: #737373; font-size: 0.85em; margin: 0;">
    <code style="background: #0a0a0a; padding: 2px 6px; border-radius: 4px;">nimbus start</code> — set up once on your laptop, free forever.
  </p>
</div>

<div style="background: #000000; border: 1px solid #262626; border-radius: 12px; padding: 24px;">
  <h3 style="color: #ffffff; font-size: 1.1em; margin: 0 0 8px 0;">For a small team</h3>
  <p style="color: #a3a3a3; font-size: 0.95em; line-height: 1.5; margin: 0 0 12px 0;">
    Give everyone on the team their own Nimbus employee. They share context, remember what each person prefers, and never lose a customer note.
  </p>
  <p style="color: #737373; font-size: 0.85em; margin: 0;">
    Every action is signed, audited, and reversible.
  </p>
</div>

<div style="background: #000000; border: 1px solid #262626; border-radius: 12px; padding: 24px;">
  <h3 style="color: #ffffff; font-size: 1.1em; margin: 0 0 8px 0;">For a company that needs control</h3>
  <p style="color: #a3a3a3; font-size: 0.95em; line-height: 1.5; margin: 0 0 12px 0;">
    Run Nimbus inside your own infrastructure, with your own keys and your own audit logs. Or hand it to us and we run it. Same employee either way.
  </p>
  <p style="color: #737373; font-size: 0.85em; margin: 0;">
    <a href="cloud/" style="color: #a3a3a3;">Compare self-host vs. Cloud →</a>
  </p>
</div>

</div>

---

## The Semantic Gateway (mcp.json)

<p style="color: #a3a3a3; font-size: 0.95em; margin: 0 0 16px 0;">
  <em>For the curious: Nimbus runs on a small config file that lists every app your employee can use. You probably won't need to touch it — Nimbus comes with sensible defaults.</em>
</p>

Nimbus aggregates all your stdio and HTTP-based MCP servers into a single interface. When an AI model requests a capability, Nimbus dynamically discovers and executes the appropriate tool using vector embeddings stored in Qdrant.

Configure your active servers by modifying `mcp.json` in your Nimbus home directory:

```json
{
  "mcpServers": {
    "playwright-mcp": {
      "url": "http://localhost:3100/mcp",
      "transport": "streamable-http"
    },
    "notion-mcp": {
      "url": "https://mcp.notion.com/mcp",
      "transport": "streamable-http",
      "auth": "oauth"
    },
    "linkedin-mcp": {
      "command": "uv",
      "args": ["run", "-m", "linkedin_mcp_server", "--transport", "stdio"]
    }
  }
}
```

The gateway exposes the MCP transport surface directly — there is no `nimbus-utility-mcp` wrapper namespace. Two tools do all the work the model needs to discover and act on registered servers:

1. **`find_tools`** — Semantic search across all configured MCP backends (and the validator catalog, via the `kind` discriminator). Your model asks for "browse linkedin" and gets back only the relevant namespaced tool schemas (`<server>_<tool>`) it can dispatch against. Read-only.
2. **`execute_tool`** — The generic dispatcher. Takes a tool name returned by `find_tools` and the arguments, fans the call out to the right backend server, and streams the result back. Read/write annotations depend on the downstream tool — the dispatcher itself never deletes user data.

Other tools live on the same transport for the agent's own bookkeeping — `nimbus_agent`, `nimbus_todo_write`, `nimbus_get_task_progress_log` — but the two above are the surface area for talking to the apps in `mcp.json`.

---

## CLI Reference

<p style="color: #a3a3a3; font-size: 0.95em; margin: 0 0 16px 0;">
  <em>For the technical user: every command Nimbus understands. Most people only need <code>nimbus start</code> and <code>nimbus doctor</code> — the rest is for when something goes sideways.</em>
</p>

The `nimbus` CLI controls the lifecycle of your local Nimbus workspace across Docker and Docker-free Linux runtimes.

| Command | Action |
|:---|:---|
| `nimbus start` | Start services using the selected runtime. Docker mode starts containers; Docker-free Linux mode starts the PRoot-managed services. |
| `nimbus start --build` | Docker mode only. Rebuilds Docker images from the current source and boots services cleanly. |
| `nimbus start --gateway` | Docker mode only. Runs only the gateway container — skip the full stack for CI or remote MCP-only use. |
| `nimbus start --fresh` | Docker mode only. Wipes Docker data volumes, regenerates Postgres/Redis credentials and re-initializes the data directory. |
| `nimbus stop` | Safely stop all Nimbus services and free their ports. |
| `nimbus upgrade` | Refresh service images or Docker-free root filesystems, depending on the selected runtime. |
| `nimbus update [--gateway]` | Updates the CLI. In Docker-free Linux mode, also refreshes the runtime scripts and service root filesystems; `--gateway` is Docker-only. |
| `nimbus uninstall` | Removes the runtime, configuration and local data. Docker mode supports `--keep-config`; Docker-free mode confirms interactively and removes the full Nimbus home. |
| `nimbus doctor` | Diagnose. Checks Docker or PRoot compatibility, service health, version skew and credential drift. |
| `nimbus dashboard install` | Install the optional Agent Dashboard companion in Docker mode; it is included in the Docker-free runtime. |
| `nimbus dashboard uninstall` | Docker mode only. The Docker-free runtime includes the Dashboard as part of its managed stack and cannot remove it independently. |
| `nimbus dashboard status` | Show Dashboard state in Docker mode or service state in Docker-free Linux mode. |
| `nimbus config <subcommand>` | Manage `~/.nimbus/.env` (list, get, set, unset, append, prepend, remove). |
| `nimbus mcp <subcommand>` | Manage `~/.nimbus/mcp.json` (list, get, set, remove). |
| `nimbus agent "<prompt>" [--model <id>]` | Send a prompt to the dashboard's `nimbus_agent` and stream the response. Defaults to `openrouter/free`. |
| `nimbus activate <key>` | Activate a license/registration key. |
| `nimbus env-init` | Populate CLI-owned secrets in `~/.nimbus/.env` (idempotent, non-interactive). Does **not** prompt for `OPENROUTER_API_KEY` — that's user-owned. |

See [`nimbus --help`](download.md) for the full reference, or the [Download page](download.md) for platform-specific install instructions.

!!! note "Added in v1.0.5 — `nimbus config {append, prepend, remove}`"
    Three new subcommands for comma-separated values (e.g. `OPENAI_API_KEYS`, `OPENROUTER_API_KEYS`):

    ```bash
    nimbus config append  OPENAI_API_KEYS sk-newkey    # add to the end (dedups by default)
    nimbus config prepend OPENAI_API_KEYS sk-priority  # add to the front (dedups by default)
    nimbus config remove  OPENAI_API_KEYS sk-oldkey    # drop one or many tokens (CSV)
    ```

    They mirror the gateway's CSV parser exactly (`[a, b, c]` / `a,b` / `a\nb\nc` are all accepted), and `remove` deletes the key entirely when the list becomes empty (matches `unset` semantics). Pass `--force` to bypass dedup. Available in CLI v1.0.5 and later — earlier releases don't recognize these subcommands.

---

## Ready to give your agent a real runtime?

<div style="text-align: center; margin: 48px 0 24px 0; padding: 32px; background: #0a0a0a; border: 1px solid #262626; border-radius: 12px;">
  <p style="color: #a3a3a3; font-size: 1.1em; margin: 0 0 20px 0;">
    Want a guided setup? Schedule a 1-on-1 onboarding session and we'll walk through your workspace.
  </p>
  <a href="https://calendly.com/sundayj/30min" target="_blank" style="display: inline-flex; align-items: center; gap: 8px; background: #ffffff; color: #000000; text-decoration: none; font-weight: 600; padding: 14px 28px; border-radius: 8px; font-size: 1.05em;">
    Schedule Onboarding Session →
  </a>
</div>
