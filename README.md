# Nimbus Platform Distribution
This repository contains the binary distributions and installation scripts for the Nimbus platform.

## Runtime selection

The official installer keeps one command and selects the runtime automatically:

- Docker available: use the existing Docker installation.
- Linux without Docker: use the Docker-free PRoot runtime.
- macOS and Windows: Docker Desktop or OrbStack is still required.

You can override the choice with `NIMBUS_RUNTIME=docker` or
`NIMBUS_RUNTIME=proot`. The Docker-free runtime supports Linux amd64/arm64 with
glibc 2.36+, Python 3, curl/tar/core utilities, at least 5 GB free disk space
and host ptrace support. PRoot is a
compatibility runtime, not a security boundary equivalent to Docker or a VM.

## Deployment Options

### 1. Standard VPS (Recommended)
The easiest way to deploy Nimbus is on a standard Linux VPS (Ubuntu, Debian, etc.).
```bash
curl -fsSL https://nimbus.yoodule.com/install.sh | bash
nimbus start
```

### 2. Deploy on Railway
If you prefer a managed PaaS, you can deploy the entire Nimbus stack (Gateway, Dashboard, Postgres, Redis, Qdrant) directly to Railway with one click.

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.com/template/nimbus-agent-247-employee)
