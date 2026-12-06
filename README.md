# XPY Keystone

> **Project home: GitHub** · **Download mirror for mainland China: Gitee** · **In-module updates: still use Gitee**

XPY Keystone is a KeyMint / Keybox management and device attestation helper module for rooted Android devices. Its WebUI shows certificate status, manages Keybox files, sets SOTER identities and per-app scope, and runs system diagnostics.

<div align="center">

[User manual](https://ydybxpy-x.github.io/xpy-keystone/) · [GitHub project home](https://github.com/YDYBXPY-x/xpy-keystone) · [Main GitHub releases](https://github.com/YDYBXPY-x/xpy-keystone/releases) · [Gitee download mirror](https://gitee.com/ydybxpy/xpy-keystone/releases) · [About the project and feedback](https://ydybxpy-x.github.io/xpy-keystone/about)

</div>

## Start from what you want to do

| Goal | Where to start |
| --- | --- |
| First install or upgrade | [Install and update guide](https://ydybxpy-x.github.io/xpy-keystone/guide/installation) |
| First time opening the WebUI | [First-run checks](https://ydybxpy-x.github.io/xpy-keystone/guide/first-run) |
| Check or sync the Keybox | [Certificates and Keybox guide](https://ydybxpy-x.github.io/xpy-keystone/guide/keybox) |
| Set the target apps | [App scope guide](https://ydybxpy-x.github.io/xpy-keystone/guide/app-scope) |
| Back up or restore | [Backup and restore guide](https://ydybxpy-x.github.io/xpy-keystone/guide/backup) |
| Integrity, attestation key or SOTER errors | [Attestation troubleshooting](https://ydybxpy-x.github.io/xpy-keystone/troubleshooting/integrity-and-soter) |
| Anything else | [FAQ](https://ydybxpy-x.github.io/xpy-keystone/faq/) · [Troubleshooting index](https://ydybxpy-x.github.io/xpy-keystone/troubleshooting/) |
| Preparing diagnostics or filing feedback | [Preparing diagnostics and feedback material](https://ydybxpy-x.github.io/xpy-keystone/diagnostics) |

## What the project does

### Keybox and attestation status

- View the current certificate and Keybox status, and run the module's sync, switch and rollback actions from the WebUI.
- View certificate chain details and expiry dates; the exact fields depend on the installed version and the device implementation.
- View RKP, KeyMint, Keystore2 and TEE / StrongBox status and diagnostics.

### App identity and scope

- Manage app scope and SOTER identity binding.
- Manage target apps per Android user.
- Adjust and re-test configuration one app at a time, so a batch change does not make problems hard to trace.

### System maintenance

- View module status and cloud connection status.
- Export redacted diagnostics to help pin down problems on the device, the system or the app side.
- Install and update the module through your module manager.

## Downloading and updating: which platform does what

| Purpose | Platform | Notes |
| --- | --- | --- |
| Project home, issues, docs, main releases | [GitHub](https://github.com/YDYBXPY-x/xpy-keystone) | Project home and source of version releases |
| Manual downloads from mainland China | [Gitee releases](https://gitee.com/ydybxpy/xpy-keystone/releases) | Mirrors the same build as GitHub for easier local download |
| In-module updates | Gitee | The download and changelog URLs in `update.json` keep pointing at Gitee |

Each dual-platform release should use the same ZIP, and you should check the SHA-256 on both sides. If downloads are unreliable, prefer the Gitee mirror; check the GitHub release when you need to confirm the main release record.

## Installing and updating

### First install

1. Read the release notes for the current version and confirm your device meets the system and architecture requirements listed there.
2. For everyday downloads, prefer the [Gitee mirror](https://gitee.com/ydybxpy/xpy-keystone/releases/latest); the [main GitHub release](https://github.com/YDYBXPY-x/xpy-keystone/releases/latest) works too.
3. Install the local ZIP from a compatible manager such as KernelSU or Magisk, then reboot when prompted.
4. Open the WebUI, wait for the first initialisation to finish, then check the status.

### Updating an installed module

The in-module update manifest keeps using the Gitee address. If your manager shows an update entry, follow the manager's flow; if it does not, download the ZIP from the Gitee release and install it through the manager. Back up your configuration before upgrading; any backup that contains the Keybox must stay in a controlled location on your own device.

Full steps: [Install and update guide](https://ydybxpy-x.github.io/xpy-keystone/guide/installation).

## Troubleshooting principles

1. First record the **full error, when it happened, the module version and how far the problem reaches**.
2. Check the WebUI status and diagnostics first, then decide whether the problem lies in the module, the device system, the app being tested or a server-side decision.
3. Change one setting at a time and re-test straight away; if you cannot confirm an improvement, roll back first.
4. Never clear KeyMint persistent state because of a single test output, and never upload private keys or full backups publicly.
5. Work through the [troubleshooting index](https://ydybxpy-x.github.io/xpy-keystone/troubleshooting/) item by item, and file an issue only if you still need help.

## Feedback and contributing

- Features, bugs and usage questions: file a [GitHub issue](https://github.com/YDYBXPY-x/xpy-keystone/issues) first.
- If GitHub is hard to reach, use [Gitee issues](https://gitee.com/ydybxpy/xpy-keystone/issues).
- A useful report includes the device model, Android / ROM, root solution, module version, reproduction steps, expected and actual results, and redacted diagnostics.
- Releases, documentation sources and workflows follow the GitHub home; Gitee is for mirroring and local downloads.

**Privacy note:** before posting publicly, remove account details, Keybox private keys, device serial numbers, access tokens and any other personal information. Never upload a full Keybox or key-state backup to an issue, a group chat or cloud storage.

## Scope and notes

This repository publishes only the compiled module artefacts, documentation and release notes; the module source code is not published here. The documentation describes the general paths through the UI; labels may differ slightly between versions, so trust the WebUI on your device and the release notes for your build. Documentation dates are those shown on the page.
