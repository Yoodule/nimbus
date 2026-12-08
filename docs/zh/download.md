# 下载 Nimbus

<p style="color: #a3a3a3; font-size: 1.1em; margin: -8px 0 32px 0;">
  面向生产 AI Agent 的统一 MCP 网关。一条命令即可安装 CLI、网关及所有捆绑的 MCP 服务器 —— 经过 SHA256 校验、无需注册、本地运行。
</p>

<div class="prereq-callout" markdown="1">

**运行环境:** 推荐使用 Docker，检测到可用时安装程序会自动使用。对于没有 Docker 的兼容 Linux 主机，安装程序会选择 Docker-free PRoot 运行时。macOS 和 Windows 仍需要 Docker Desktop 或 OrbStack。

**快速检查 —— 请先运行以下命令:**

```bash
docker ps
```

如果 Linux 上没有安装 Docker，可以直接继续安装。如果已安装 Docker 但守护进程未运行，请启动 Docker，或明确选择 PRoot：

``bash
curl -fsSL https://nimbus.yoodule.com/install.sh | NIMBUS_RUNTIME=proot bash
``

</div>

<div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; border-radius: 12px; margin: 24px 0 16px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.35);">
  <iframe src="https://www.youtube.com/embed/7IWGp7vRJbA" title="Nimbus 安装讲解" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"></iframe>
</div>

<p style="color: #737373; font-size: 0.9em; margin: 0 0 32px 0;">
  视频完整演示了 macOS 上的安装流程:Docker 检查、安装命令、仪表盘安装提示、OpenRouter API 密钥,以及从仪表盘导入入门工作流。Linux 和 Windows 流程相同,只是使用下面的相应安装程序。
</p>

## 根据你的平台安装

=== "macOS"

    支持 Apple Silicon 和 Intel。需要 macOS 12 Monterey 或更高版本。

    **安装(最新版本):**

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | bash
    ```

    安装程序会自动检测 Apple Silicon 还是 Intel,并对照已发布的 SHA256SUMS 进行校验。

    直接下载:

    - [Apple Silicon(M1/M2/M3/M4)→](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-darwin-arm64.tar.gz)
    - [Intel Mac →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-darwin-amd64.tar.gz)

    **系统要求:**

    - **操作系统:** macOS 12 Monterey 或更高版本(Apple Silicon 或 Intel)
    - **Docker:** Docker Desktop 4.x+ 或 [OrbStack](https://orbstack.dev/) —— 守护进程必须处于运行状态
    - **主机工具:** Python 3、curl、tar、sha256sum、setsid 和标准核心工具（仅 Docker-free Linux）
    - **CLI 下载:** 约 30 MB
    - **内存:** 最低 4 GB,推荐 8 GB

    **固定到特定版本:**

    将 `NIMBUS_VERSION` 设置在管道的右侧(这样 `curl` 看不到它,变量会到达已安装的脚本):

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | NIMBUS_VERSION=v1.0.3 bash
    ```

=== "Linux"

    支持 x86_64 和 aarch64。已在 Ubuntu 22.04+、Debian 12+、Fedora 39+ 和 Arch 上测试。

    **安装(最新版本):**

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | bash
    ```

    直接下载:

    - [x86_64 →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-linux-amd64.tar.gz)
    - [aarch64 →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-linux-arm64.tar.gz)

    **系统要求:**

    - **操作系统:** glibc 2.31+(Ubuntu 22.04、Debian 12、Fedora 39、Arch)
    - **运行时:** 推荐 Docker Engine + Compose；兼容 Linux 也可使用 Docker-free PRoot
    - **CPU:** x86_64 (amd64) 或 ARM64 (aarch64)
    - **glibc:** Docker 模式 2.31+；PRoot 模式 2.36+
    - **磁盘:** Docker 模式 2 GB；PRoot 安装和更新至少预留 5 GB
    - **Python:** 3.12+(如果未安装,会通过 [`uv`](https://astral.sh/uv) 自动安装)
    - **磁盘:** CLI 约需 30 MB,拉取 Docker 镜像后约 2 GB
    - **内存:** 最低 4 GB,推荐 8 GB

    **固定到特定版本:**

    将 `NIMBUS_VERSION` 设置在管道的右侧(这样 `curl` 看不到它,变量会到达已安装的脚本):

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | NIMBUS_VERSION=v1.0.3 bash
    ```

=== "Windows"

    支持 PowerShell 和 WSL2。不需要管理员权限。安装程序会处理 PATH 设置并将 Nimbus 注册到你的用户配置中。

    **安装(最新版本):**

    ```powershell
    irm https://nimbus.yoodule.com/install.ps1 | iex
    ```

    直接下载:

    - [一键:install.cmd 启动器 →](https://nimbus.yoodule.com/install.cmd)
    - [Windows(x64)→](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-windows-amd64.tar.gz)

    **系统要求:**

    - **操作系统:** Windows 10 build 19041+ 或启用了 WSL2 的 Windows 11
    - **Docker:** Docker Desktop 4.x+(使用 WSL2 后端)—— 守护进程必须处于运行状态
    - **Python:** 3.12+(如果未安装,会通过 [`uv`](https://astral.sh/uv) 自动安装)
    - **磁盘:** CLI 约需 30 MB,拉取 Docker 镜像后约 2 GB
    - **内存:** 最低 4 GB,推荐 8 GB(Qdrant + Docker)

    **固定到特定版本:**

    在运行安装程序前,先在 shell 中设置 `NIMBUS_VERSION`(这样变量会到达已安装的脚本):

    ```powershell
    $env:NIMBUS_VERSION = "v1.0.3"; irm https://nimbus.yoodule.com/install.ps1 | iex
    ```

---

在 [releases 页面](https://github.com/Yoodule/nimbus/releases) 浏览所有已发布的版本。

---

## 安装前验证

每个发布版本都附带一个 `SHA256SUMS` 文件。安装程序会自动校验。如需自行检查校验和,请从 [releases 页面](https://github.com/Yoodule/nimbus/releases) 获取该文件并执行:

```bash
sha256sum -c --strict SHA256SUMS
```

每个发布版本都由 GitHub Actions 提供 SLSA 签名。你可以在 [releases 页面](https://github.com/Yoodule/nimbus/releases) 查看签名证明。

---

## 升级

CLI 会原地升级自身。`mcp.json`、`.env`、OAuth 令牌和 Qdrant 索引都会保留:

```bash
nimbus upgrade
``

Docker 模式下，`nimbus upgrade` 更新服务镜像，`nimbus update` 更新 CLI 二进制文件；`nimbus update --gateway` 会同时更新两者。没有 Docker 的 Linux 模式下，`nimbus update` 或 `nimbus upgrade` 会一起更新 CLI、PRoot 脚本和服务根文件系统。指定版本时使用 `nimbus update v1.0.3`（不要加 `--version`）。`

升级到特定版本:

```bash
nimbus update --version v1.0.3
```

---

## 卸载

一步移除 CLI、网关、本地运行时和安装目录：

```bash
nimbus uninstall
```

Docker 模式下，如需在重新安装前保留配置（`mcp.json`、`.env` 和令牌），请使用 `--keep-config`：

``bash
nimbus uninstall --keep-config
``

Docker-free Linux 模式不支持 `--keep-config`。交互式终端会先要求确认，然后删除整个 Nimbus 目录及本地数据。

---

## 安装的内容

安装程序会将所有内容写入 `~/.nimbus/` 目录(或你设置的 `$NIMBUS_HOME`):

```
~/.nimbus/
├── nimbus                # CLI 垫片
├── nimbus-gateway-*      # 编译后的网关二进制文件
├── mcp.json              # 服务器注册表
├── servers/              # 捆绑的 MCP 服务器
├── .env                  # 本地配置(OPENROUTER_API_KEY、QDRANT_URL、…)
└── logs/                 # 运行日志
```

它还会将 `export NIMBUS_HOME` 和 `PATH` 添加到你的 shell 配置文件(`~/.zshrc`、`~/.bashrc` 或 Windows 上的 `$PROFILE`),以便在新的 shell 中 `nimbus` 位于 PATH 上。

---

## FAQ

### 在我的 Apple Silicon Mac 上,安装程序提示"arm64 not found"。

该消息来自过时的安装程序。请运行 `nimbus upgrade` 拉取最新版,或直接获取最新脚本:

```bash
curl -fsSL https://raw.githubusercontent.com/Yoodule/nimbus/main/install.sh -o /tmp/install.sh && bash /tmp/install.sh
```

当前的安装程序会跟踪 GitHub 的 CDN 重定向,检测你的架构,并在资源确实缺失时以可操作的错误快速失败。

### 我可以在没有 Docker 的机器上安装吗?

可以，但仅限受支持的 Linux 主机。未检测到 Docker 可执行文件时，官方安装程序会自动选择 PRoot 运行时。支持 Linux amd64/arm64、glibc 2.36 及以上、至少 5 GB 可用磁盘空间，并要求主机允许 ptrace。macOS 和 Windows 仍需要 Docker Desktop 或 OrbStack。PRoot 是兼容性运行机制，并不提供与 Docker 或虚拟机等同的安全隔离边界。

### 下载体积有多大?

CLI 压缩包约 30 MB。首次启动时拉取的 Docker 镜像还会再增加约 2 GB(网关、Qdrant、Postgres、Redis、Playwright/Chromium)。

### 我的 OAuth 令牌存放在哪里?

默认情况下存放在内存中 —— 重启时需要重新授权。网关的 OAuth 客户端负责处理这一流程;在默认安装中,令牌不会持久化到磁盘。

### 在 Apple Silicon 上通过 Rosetta 运行可以吗?

可以 —— 在安装命令前设置 `NIMBUS_HOST_ARCH=amd64` 以获取 Intel 版本。我们不提供通用二进制,因为 Gatekeeper 工具会为少数用户额外增加 60 MB 以上;Rosetta 会透明地进行翻译。

### 如何在同一台主机上运行多个 Nimbus 实例? {#how-do-i-run-multiple-nimbus-instances-on-the-same-host}

Nimbus 绑定到固定的主机端口(dashboard `3000`、网关 `8088`、noVNC `6080`、Postgres `5433`、Redis `6379`、Qdrant `6333`/`6334`),因此默认安装是单实例的。要运行第二个实例,请克隆仓库,在 `compose.yaml` 中重新映射端口,设置唯一的 `NIMBUS_HOME`,并设置 `COMPOSE_PROJECT_NAME` 以避免两个栈发生冲突。详细步骤请参阅下方的[多实例部分](#how-do-i-run-multiple-nimbus-instances-on-the-same-host)。

### 安装卡住或 curl 失败 —— 怎么办?

最常见的原因是公司代理拦截了 TLS。请设置 `HTTPS_PROXY` 后重试。如果问题出在 CDN,安装脚本接受 `NIMBUS_VERSION` 以固定到已知可用的发布版本,也可以从 [releases 页面](https://github.com/Yoodule/nimbus/releases) 直接下载 tarball 并手动解压到 `~/.nimbus/` —— 该二进制是自包含的。

---

<div style="text-align: center; margin: 48px 0 24px 0; padding: 32px; background: #0a0a0a; border: 1px solid #262626; border-radius: 12px;">
  <p style="color: #a3a3a3; font-size: 1.05em; margin: 0 0 16px 0;">
    想要获得指导性设置?预约一对一的上线辅导,我们将一起浏览你的工作区。
  </p>
  <a href="https://calendly.com/sundayj/30min" target="_blank" style="display: inline-flex; align-items: center; gap: 8px; background: #ffffff; color: #000000; text-decoration: none; font-weight: 600; padding: 12px 24px; border-radius: 8px; font-size: 1em;">
    预约上线辅导 →
  </a>
</div>
