# Download Nimbus

<p style="color: #a3a3a3; font-size: 1.1em; margin: -8px 0 32px 0;">
  The unified MCP gateway for production AI agents. One command installs the CLI, the gateway, and every bundled MCP server — SHA256-verified, no sign-up, runs locally.
</p>

<div class="prereq-callout" markdown="1">

**Runtime prerequisite:** Docker is recommended and used automatically when available. On supported Linux hosts without Docker, the same installer selects the Docker-free PRoot runtime. macOS and Windows still require Docker Desktop or OrbStack.

**Quick check — run this first:**

```bash
docker ps
```

If Docker is not installed on Linux, you can continue without it. If Docker is
installed but its daemon is stopped, start it before installing, or explicitly
select PRoot with NIMBUS_RUNTIME=proot:

```bash
curl -fsSL https://nimbus.yoodule.com/install.sh | NIMBUS_RUNTIME=proot bash
```

</div>

<div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; border-radius: 12px; margin: 24px 0 16px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.35);">
  <iframe src="https://www.youtube.com/embed/7IWGp7vRJbA" title="Nimbus install walkthrough" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"></iframe>
</div>

<p style="color: #737373; font-size: 0.9em; margin: 0 0 32px 0;">
  The video follows the macOS install end-to-end: Docker check, the install command, the dashboard prompt, the OpenRouter API key, and importing a starter workflow from the dashboard. Linux and Windows follow the same flow with their respective installers below.
</p>

## Install for your platform

=== "macOS"

    Apple Silicon & Intel. Requires macOS 12 Monterey or later.

    **Install (latest):**

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | bash
    ```

    The installer auto-detects Apple Silicon vs Intel and verifies against the published SHA256SUMS.

    Direct downloads:

    - [Apple Silicon (M1/M2/M3/M4) →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-darwin-arm64.tar.gz)
    - [Intel Macs →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-darwin-amd64.tar.gz)

    **System requirements:**

    - **OS:** macOS 12 Monterey or later (Apple Silicon or Intel)
    - **Docker:** Docker Desktop 4.x+ or [OrbStack](https://orbstack.dev/) — daemon must be running
    - **Python:** 3.12+ (auto-installed via [`uv`](https://astral.sh/uv) if missing)
    - **Disk:** ~30 MB for the CLI, ~2 GB once Docker images are pulled
    - **RAM:** 4 GB minimum, 8 GB recommended

    **Pin a specific version:**

    Set `NIMBUS_VERSION` on the right-hand side of the pipe (so `curl` doesn't see it and the variable reaches the installed script):

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | NIMBUS_VERSION=v1.0.3 bash
    ```

=== "Linux"

    x86_64 & aarch64. Tested on Ubuntu 22.04+, Debian 12+, Fedora 39+, and Arch.

    **Install (latest):**

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | bash
    ```

    Direct downloads:

    - [x86_64 →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-linux-amd64.tar.gz)
    - [aarch64 →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-linux-arm64.tar.gz)

    **System requirements:**

    - **OS:** Supported glibc-based Linux distribution.
    - **Runtime:** Docker Engine + Compose (recommended), or Docker-free PRoot mode.
    - **CPU:** x86_64 (amd64) or ARM64 (aarch64).
    - **glibc:** 2.31+ for Docker mode; 2.36+ for Docker-free mode.
    - **Disk:** ~2 GB for Docker mode; at least 5 GB free for Docker-free installation and updates.
    - **Host tools:** Python 3, curl, tar, sha256sum, setsid and standard core utilities (Docker-free Linux only).
    - **RAM:** 4 GB minimum, 8 GB recommended.
    - **Docker-free compatibility:** host ptrace support and outbound HTTPS access to GitHub, GHCR and Docker Hub.

    **Pin a specific version:**

    Set `NIMBUS_VERSION` on the right-hand side of the pipe (so `curl` doesn't see it and the variable reaches the installed script):

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | NIMBUS_VERSION=v1.0.3 bash
    ```

=== "Windows"

    PowerShell & WSL2. Administrator is not required. The installer handles PATH setup and registers Nimbus in your user profile.

    **Install (latest):**

    ```powershell
    irm https://nimbus.yoodule.com/install.ps1 | iex
    ```

    Direct downloads:

    - [One-click: install.cmd launcher →](https://nimbus.yoodule.com/install.cmd)
    - [Windows (x64) →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-windows-amd64.tar.gz)

    **System requirements:**

    - **OS:** Windows 10 build 19041+ or Windows 11 with WSL2 enabled
    - **Docker:** Docker Desktop 4.x+ (with WSL2 backend) — daemon must be running
    - **Python:** 3.12+ (auto-installed via [`uv`](https://astral.sh/uv) if missing)
    - **Disk:** ~30 MB for the CLI, ~2 GB once Docker images are pulled
    - **RAM:** 4 GB minimum, 8 GB recommended (Qdrant + Docker)

    **Pin a specific version:**

    Set `NIMBUS_VERSION` in your shell before running the installer (so the variable reaches the installed script):

    ```powershell
    $env:NIMBUS_VERSION = "v1.0.3"; irm https://nimbus.yoodule.com/install.ps1 | iex
    ```

---

Browse all published versions on the [releases page](https://github.com/Yoodule/nimbus/releases).

---

## Verify Before You Install

Every release ships with a `SHA256SUMS` file. The installer checksums automatically. To inspect the checksums yourself, grab the file from the [releases page](https://github.com/Yoodule/nimbus/releases) and run:

```bash
sha256sum -c --strict SHA256SUMS
```

Every release is SLSA-attested by GitHub Actions. You can view the attestation on the [releases page](https://github.com/Yoodule/nimbus/releases).

---

## Upgrade

Docker mode has separate CLI and service updates:

``bash
nimbus upgrade           # refresh service images (gateway + dashboard)
nimbus update            # self-update the CLI binary
nimbus update --gateway  # self-update the CLI + pull/restart the gateway
``

In Docker-free Linux mode, `nimbus update` (or `nimbus upgrade`) refreshes the
CLI, PRoot runtime scripts and service root filesystems together, then restarts
the stack. The Docker-free wrapper does not support the Docker-only
`--gateway` flag.

Your `mcp.json`, `.env`, OAuth credentials and persistent database/vector data
are preserved across updates.

To pin a version during install, set `NIMBUS_VERSION` on the right-hand side
of the pipe:

``bash
curl -fsSL https://nimbus.yoodule.com/install.sh | NIMBUS_VERSION=v1.0.3 bash
``

---

## Uninstall

Docker mode:

``bash
nimbus uninstall
``

To keep your config (`mcp.json`, `.env`, tokens) for a future reinstall, pass
`--keep-config`:

``bash
nimbus uninstall --keep-config
``

Docker-free Linux mode:

``bash
nimbus uninstall
``

The Docker-free runtime asks for confirmation in interactive terminals before
deleting the local database/vector data, credentials and configuration. In
non-interactive shells it proceeds without a prompt. It does not currently
support `--keep-config`.

---

---

## What Gets Installed

The installer writes everything under `~/.nimbus/` (or `$NIMBUS_HOME` if you set it):

``text
~/.nimbus/
├── nimbus                 # CLI in Docker mode; runtime shim in Docker-free mode
├── nimbus-linux-<arch>    # compiled CLI used by the Docker-free shim
├── compose.yaml           # pinned service image references
├── mcp.json               # MCP server registry and user configuration
├── .env                   # local configuration and secrets
├── servers/               # bundled MCP servers (Docker mode)
├── projects/              # local project workspace
├── runtime/rootless/      # Docker-free Linux service scripts
├── bin/proot              # pinned PRoot executable (Docker-free Linux)
├── images/                # unpacked service root filesystems (Docker-free Linux)
├── data/                  # persistent service and authentication data
├── logs/                  # runtime logs
├── run/                   # managed process IDs and runtime state
└── release/               # installed version and release templates
``


The runtime-specific directories (runtime/rootless/, bin/proot, images/,
run/ and release/) are created only when the Docker-free Linux runtime is
selected. The data/, mcp.json, .env and projects/ directories are shared
with Docker mode.

It also adds `export NIMBUS_HOME` and `PATH` to your shell config (`~/.zshrc`, `~/.bashrc`, or `$PROFILE` on Windows) so `nimbus` is on your PATH in new shells.

---

## FAQ

### The installer says "arm64 not found" on my Apple Silicon Mac.

That message is from an outdated installer. Run `nimbus upgrade` to pull the latest, or fetch a fresh copy of the script directly:

```bash
curl -fsSL https://raw.githubusercontent.com/Yoodule/nimbus/main/install.sh -o /tmp/install.sh && bash /tmp/install.sh
```

The current installer follows GitHub's CDN redirect, detects your architecture, and fails fast with an actionable error if the asset is genuinely missing.

### Can I install on a machine without Docker?

Yes, on supported Linux hosts. The official installer automatically selects the Docker-free PRoot runtime when the Docker executable is not installed. It supports Linux amd64 and arm64, glibc 2.36+, at least 5 GB free disk space and hosts that permit ptrace.

macOS and Windows still require Docker Desktop or OrbStack. If Docker is installed but its daemon is stopped, the installer keeps the Docker path rather than silently creating a second runtime. You can explicitly choose with `NIMBUS_RUNTIME=docker` or `NIMBUS_RUNTIME=proot`.

PRoot is a compatibility mechanism, not a security boundary equivalent to Docker namespaces or a virtual machine. Use Docker when you need stronger workload isolation.

### How big is the download?

The CLI archive is approximately 30 MB. Docker mode downloads roughly 2 GB of service images on first start. Docker-free Linux mode needs at least 5 GB of free disk space during installation and updates for staging and runtime data.

### Where do my OAuth tokens live?

OAuth credentials are stored locally under the Nimbus data directory (data/auth in Docker mode and data/gateway-auth in Docker-free mode). They persist across restarts and are not sent to Nimbus servers. Keep the directory private; uninstall removes it with the rest of the local data.

### Does this work on Apple Silicon under Rosetta?

Yes — set `NIMBUS_HOST_ARCH=amd64` before the install command to pull the Intel build. We don't ship a universal binary because the gatekeeper tooling adds 60+ MB for a small subset of users; Rosetta handles it transparently.

### How do I run multiple Nimbus instances on the same host? {#how-do-i-run-multiple-nimbus-instances-on-the-same-host}

Nimbus binds to fixed host ports (`3000` for the dashboard, `8088` for the gateway, `6080` for noVNC, `5433` for Postgres, `6379` for Redis, `6333`/`6334` for Qdrant), so the default install is single-instance. To run a second, clone the repo, remap ports in `compose.yaml`, set a unique `NIMBUS_HOME`, and set `COMPOSE_PROJECT_NAME` so the two stacks don't collide. Full details in the [Multiple Instances section](#how-do-i-run-multiple-nimbus-instances-on-the-same-host) below.

### The install hangs or curl fails — what now?

Most common cause: a corporate proxy intercepting TLS. Set `HTTPS_PROXY` and try again. If the issue is the CDN specifically, the install script accepts `NIMBUS_VERSION` to pin a known-good release, and you can also download the tarball directly from the [releases page](https://github.com/Yoodule/nimbus/releases) and untar it into `~/.nimbus/` by hand — the binary is self-contained.

---

<div style="text-align: center; margin: 48px 0 24px 0; padding: 32px; background: #0a0a0a; border: 1px solid #262626; border-radius: 12px;">
  <p style="color: #a3a3a3; font-size: 1.05em; margin: 0 0 16px 0;">
    Want a guided setup? Schedule a 1-on-1 onboarding session and we'll walk through your workspace.
  </p>
  <a href="https://calendly.com/sundayj/30min" target="_blank" style="display: inline-flex; align-items: center; gap: 8px; background: #ffffff; color: #000000; text-decoration: none; font-weight: 600; padding: 12px 24px; border-radius: 8px; font-size: 1em;">
    Schedule Onboarding Session →
  </a>
</div>
