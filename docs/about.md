# About the project and feedback

## What XPY Keystone is

XPY Keystone is a KeyMint / Keybox management and device attestation helper module for rooted Android devices. The project publishes the compiled module package, user documentation, release notes and the feedback channels. For what any given build can do, trust the WebUI and release notes of the version installed on your device.

## Feature overview

- **Certificates and Keybox**: view the current state and use whichever sync, switch, rollback or validity check the installed WebUI supports.
- **System status**: view KeyMint, Keystore2, TEE / StrongBox and RKP status and diagnostics.
- **App configuration**: manage app scope, SOTER identities and per-app configuration.
- **System maintenance**: view module status and cloud connection status, and export diagnostics.

Fields and available actions change with the module version and the device implementation. Note the original state before you act, and re-test with the same test afterwards.

## Platform roles

| Platform | Main role |
| --- | --- |
| [GitHub project home](https://github.com/YDYBXPY-x/xpy-keystone) | Project home, documentation source, issues, Actions and main releases |
| [GitHub Pages](https://ydybxpy-x.github.io/xpy-keystone/) | Online user manual |
| [Gitee repository](https://gitee.com/ydybxpy/xpy-keystone) | Mirror for mainland China and backup feedback channel |
| Gitee releases | Manual downloads for mainland China and in-module updates; `update.json` keeps pointing at Gitee |

The releases for one version on both platforms should use the same ZIP, with the SHA-256 checked. If the version markers on the home and the mirror disagree, treat the GitHub release as the record of truth and wait for the mirror to catch up.

## Before filing an issue

1. Follow the [troubleshooting overview](./troubleshooting/) to record the environment, the error, how far it reaches and what you have already tried.
2. Search existing issues to see whether the same problem is already reported.
3. Decide whether you are reporting the module download, the WebUI cloud connection, certificate sync, the behaviour of one app, or a system service state.
4. Export diagnostics, then check the attachment for sensitive material.

File [GitHub issues](https://github.com/YDYBXPY-x/xpy-keystone/issues) first; use [Gitee issues](https://gitee.com/ydybxpy/xpy-keystone/issues) when GitHub is hard to reach.

## What to include in a report

- Module version, root manager and its version.
- Device model, Android version and ROM.
- The related app's name, version and install source (only when relevant).
- The full error, when it happened, how far it reaches, and the last time everything worked.
- Reproduction steps, expected and actual results, and each action you tried with its result.
- Redacted WebUI screenshots or diagnostics.

## Privacy and data

The Keybox, private keys and full key-state backups are sensitive. Never upload them to public repositories, issues, group chats or public cloud storage. Before reporting publicly, remove accounts, tokens, device serial numbers and any other identifying personal information.

## Scope of this documentation

This site explains the general flow and does not promise an attestation result on any particular device or for any third-party app. Button names, fields and flows follow the current WebUI; version differences follow the release notes of the matching GitHub release.
