# Télécharger Nimbus

<p style="color: #a3a3a3; font-size: 1.1em; margin: -8px 0 32px 0;">
  La passerelle MCP unifiée pour les agents IA en production. Une seule commande installe le CLI, la passerelle et tous les serveurs MCP inclus — vérifiés par SHA256, sans inscription, exécutés localement.
</p>

<div class="prereq-callout" markdown="1">

**Prérequis d'exécution :** Docker est recommandé et utilisé automatiquement lorsqu'il est disponible. Sur un hôte Linux compatible sans Docker, l'installateur sélectionne le runtime PRoot sans Docker. macOS et Windows nécessitent toujours Docker Desktop ou OrbStack.

**Vérification rapide — exécutez ceci d'abord :**

```bash
docker ps
```

Si Docker n'est pas installé sous Linux, vous pouvez continuer sans lui. Si Docker est installé mais que le démon est arrêté, démarrez Docker ou sélectionnez explicitement PRoot :

``bash
curl -fsSL https://nimbus.yoodule.com/install.sh | NIMBUS_RUNTIME=proot bash
``

</div>

<div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; border-radius: 12px; margin: 24px 0 16px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.35);">
  <iframe src="https://www.youtube.com/embed/7IWGp7vRJbA" title="Guide d'installation de Nimbus" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"></iframe>
</div>

<p style="color: #737373; font-size: 0.9em; margin: 0 0 32px 0;">
  La vidéo suit l'installation sur macOS de bout en bout : vérification de Docker, commande d'installation, invite du dashboard, clé API OpenRouter et importation d'un flux de travail de démarrage depuis le dashboard. Linux et Windows suivent le même flux avec leurs installateurs respectifs ci-dessous.
</p>

## Installation selon votre plateforme

=== "macOS"

    Apple Silicon et Intel. Nécessite macOS 12 Monterey ou ultérieur.

    **Installer (dernière version) :**

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | bash
    ```

    L'installateur détecte automatiquement Apple Silicon ou Intel et vérifie contre les SHA256SUMS publiés.

    Téléchargements directs :

    - [Apple Silicon (M1/M2/M3/M4) →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-darwin-arm64.tar.gz)
    - [Mac Intel →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-darwin-amd64.tar.gz)

    **Configuration requise :**

    - **OS :** macOS 12 Monterey ou ultérieur (Apple Silicon ou Intel)
    - **Docker :** Docker Desktop 4.x+ ou [OrbStack](https://orbstack.dev/) — le démon doit être en cours d'exécution
    - **Outils hôte :** Python 3, curl, tar, sha256sum, setsid et utilitaires système (Linux Docker-free uniquement)
    - **Téléchargement du CLI :** ~30 Mo.
    - **RAM :** 4 Go minimum, 8 Go recommandés

    **Épingler une version spécifique :**

    Définissez `NIMBUS_VERSION` à droite du pipe (pour que `curl` ne la voie pas et que la variable atteigne le script installé) :

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | NIMBUS_VERSION=v1.0.3 bash
    ```

=== "Linux"

    x86_64 et aarch64. Testé sur Ubuntu 22.04+, Debian 12+, Fedora 39+ et Arch.

    **Installer (dernière version) :**

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | bash
    ```

    Téléchargements directs :

    - [x86_64 →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-linux-amd64.tar.gz)
    - [aarch64 →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-linux-arm64.tar.gz)

    **Configuration requise :**

    - **OS :** glibc 2.31+ (Ubuntu 22.04, Debian 12, Fedora 39, Arch)
    - **Runtime :** Docker Engine + Compose (recommandé) ou PRoot sans Docker sur Linux compatible
    - **CPU :** x86_64 (amd64) ou ARM64 (aarch64)
    - **glibc :** 2.31+ pour Docker ; 2.36+ pour PRoot
    - **Disque :** 2 Go pour Docker ; au moins 5 Go libres pour l’installation et les mises à jour PRoot
    - **Python :** 3.12+ (installé automatiquement via [`uv`](https://astral.sh/uv) s'il est absent)
    - **Disque :** ~30 Mo pour le CLI, ~2 Go une fois les images Docker téléchargées
    - **RAM :** 4 Go minimum, 8 Go recommandés

    **Épingler une version spécifique :**

    Définissez `NIMBUS_VERSION` à droite du pipe (pour que `curl` ne la voie pas et que la variable atteigne le script installé) :

    ```bash
    curl -fsSL https://nimbus.yoodule.com/install.sh | NIMBUS_VERSION=v1.0.3 bash
    ```

=== "Windows"

    PowerShell et WSL2. Aucune élévation de privilèges requise. L'installateur se charge de configurer le PATH et enregistre Nimbus dans votre profil utilisateur.

    **Installer (dernière version) :**

    ```powershell
    irm https://nimbus.yoodule.com/install.ps1 | iex
    ```

    Téléchargements directs :

    - [One-click : lanceur install.cmd →](https://nimbus.yoodule.com/install.cmd)
    - [Windows (x64) →](https://github.com/Yoodule/nimbus/releases/latest/download/nimbus-windows-amd64.tar.gz)

    **Configuration requise :**

    - **OS :** Windows 10 build 19041+ ou Windows 11 avec WSL2 activé
    - **Docker :** Docker Desktop 4.x+ (avec backend WSL2) — le démon doit être en cours d'exécution
    - **Python :** 3.12+ (installé automatiquement via [`uv`](https://astral.sh/uv) s'il est absent)
    - **Disque :** ~30 Mo pour le CLI, ~2 Go une fois les images Docker téléchargées
    - **RAM :** 4 Go minimum, 8 Go recommandés (Qdrant + Docker)

    **Épingler une version spécifique :**

    Définissez `NIMBUS_VERSION` dans votre shell avant d'exécuter l'installateur (pour que la variable atteigne le script installé) :

    ```powershell
    $env:NIMBUS_VERSION = "v1.0.3"; irm https://nimbus.yoodule.com/install.ps1 | iex
    ```

---

Parcourez toutes les versions publiées sur la [page des releases](https://github.com/Yoodule/nimbus/releases).

---

## Vérifiez avant d'installer

Chaque release est livrée avec un fichier `SHA256SUMS`. L'installateur vérifie automatiquement les checksums. Pour inspecter les checksums vous-même, récupérez le fichier depuis la [page des releases](https://github.com/Yoodule/nimbus/releases) et exécutez :

```bash
sha256sum -c --strict SHA256SUMS
```

Chaque release est attestée par SLSA via GitHub Actions. Vous pouvez consulter l'attestation sur la [page des releases](https://github.com/Yoodule/nimbus/releases).

---

## Mise à jour

Le CLI se met à jour à sa place. Votre `mcp.json`, `.env`, vos tokens OAuth et l'index Qdrant sont conservés :

```bash
nimbus upgrade
``

En mode Docker, `nimbus upgrade` actualise les images des services et `nimbus update` met à jour le binaire CLI. `nimbus update --gateway` met à jour les deux. Sous Linux sans Docker, `nimbus update` ou `nimbus upgrade` actualise ensemble le CLI, les scripts PRoot et les systèmes de fichiers des services ; pour choisir une version, utilisez `nimbus update v1.0.3` (sans `--version`).`

Pour mettre à jour vers une version spécifique :

```bash
nimbus update --version v1.0.3
```

---

## Désinstallation

Supprime le CLI, la passerelle, le runtime local et le répertoire d'installation en une seule étape :

```bash
nimbus uninstall
```

En mode Docker, l'option `--keep-config` permet de conserver votre configuration (`mcp.json`, `.env` et les tokens) pour une réinstallation :

``bash
nimbus uninstall --keep-config
``

En mode Docker-free sous Linux, `--keep-config` n'est pas disponible. La commande demande confirmation dans les terminaux interactifs et supprime tout le répertoire Nimbus, y compris les données locales.

---

## Ce qui est installé

L'installateur écrit tout sous `~/.nimbus/` (ou `$NIMBUS_HOME` si vous le définissez) :

```
~/.nimbus/
├── nimbus                # Shim du CLI
├── nimbus-gateway-*      # Binaire de la passerelle compilé
├── mcp.json              # Registre des serveurs
├── servers/              # Serveurs MCP inclus
├── .env                  # Configuration locale (OPENROUTER_API_KEY, QDRANT_URL, …)
└── logs/                 # Logs d'exécution
```

Il ajoute également `export NIMBUS_HOME` et `PATH` à votre fichier de configuration shell (`~/.zshrc`, `~/.bashrc` ou `$PROFILE` sous Windows) pour que `nimbus` soit dans votre PATH dans les nouveaux shells.

---

## FAQ

### L'installateur affiche « arm64 not found » sur mon Mac Apple Silicon.

Ce message provient d'un installateur obsolète. Lancez `nimbus upgrade` pour récupérer la dernière version, ou récupérez directement une copie récente du script :

```bash
curl -fsSL https://raw.githubusercontent.com/Yoodule/nimbus/main/install.sh -o /tmp/install.sh && bash /tmp/install.sh
```

L'installateur actuel suit la redirection CDN de GitHub, détecte votre architecture et échoue rapidement avec un message d'erreur actionnable si l'asset manque réellement.

### Puis-je installer sur une machine sans Docker ?

Oui, sur les hôtes Linux compatibles. L'installateur officiel sélectionne automatiquement le runtime PRoot lorsque Docker n'est pas installé. Il prend en charge Linux amd64/arm64, glibc 2.36+, au moins 5 Go d'espace libre et les hôtes autorisant ptrace. macOS et Windows nécessitent toujours Docker Desktop ou OrbStack. PRoot est un mécanisme de compatibilité, pas une frontière de sécurité équivalente à Docker ou à une machine virtuelle.

### Quelle est la taille du téléchargement ?

L'archive du CLI pèse environ 30 Mo compressés. Les images Docker récupérées au premier démarrage ajoutent environ 2 Go (passerelle, Qdrant, Postgres, Redis, Playwright/Chromium).

### Où sont stockés mes tokens OAuth ?

En mémoire par défaut — réautorisez au redémarrage. Le client OAuth de la passerelle gère la danse ; les tokens ne sont pas persistés sur le disque dans l'installation par défaut.

### Cela fonctionne-t-il sur Apple Silicon avec Rosetta ?

Oui — définissez `NIMBUS_HOST_ARCH=amd64` avant la commande d'installation pour récupérer la build Intel. Nous ne distribuons pas de binaire universel, car l'outillage de gatekeeper ajoute plus de 60 Mo pour une petite minorité d'utilisateurs ; Rosetta gère la traduction de manière transparente.

### Comment exécuter plusieurs instances de Nimbus sur le même hôte ? {#how-do-i-run-multiple-nimbus-instances-on-the-same-host}

Nimbus se lie à des ports fixes de l'hôte (`3000` pour le dashboard, `8088` pour la passerelle, `6080` pour noVNC, `5433` pour Postgres, `6379` pour Redis, `6333`/`6334` pour Qdrant), donc l'installation par défaut est mono-instance. Pour en exécuter une seconde, clonez le dépôt, remappez les ports dans `compose.yaml`, définissez un `NIMBUS_HOME` unique et configurez `COMPOSE_PROJECT_NAME` pour éviter les collisions entre les deux piles. Tous les détails dans la [section Instances multiples](#how-do-i-run-multiple-nimbus-instances-on-the-same-host) ci-dessous.

### L'installation se bloque ou curl échoue — que faire ?

La cause la plus fréquente est un proxy d'entreprise qui intercepte le TLS. Définissez `HTTPS_PROXY` et réessayez. Si le problème vient spécifiquement du CDN, le script d'installation accepte `NIMBUS_VERSION` pour épingler une release réputée fonctionnelle, et vous pouvez aussi télécharger l'archive directement depuis la [page des releases](https://github.com/Yoodule/nimbus/releases) et la décompresser vous-même dans `~/.nimbus/` — le binaire est autonome.

---

<div style="text-align: center; margin: 48px 0 24px 0; padding: 32px; background: #0a0a0a; border: 1px solid #262626; border-radius: 12px;">
  <p style="color: #a3a3a3; font-size: 1.05em; margin: 0 0 16px 0;">
    Vous voulez un setup accompagné ? Réservez une session d'onboarding en 1 à 1 et nous passerons en revue votre espace de travail ensemble.
  </p>
  <a href="https://calendly.com/sundayj/30min" target="_blank" style="display: inline-flex; align-items: center; gap: 8px; background: #ffffff; color: #000000; text-decoration: none; font-weight: 600; padding: 12px 24px; border-radius: 8px; font-size: 1em;">
    Réserver une session d'onboarding →
  </a>
</div>
