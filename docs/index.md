# XPY Keystone user manual

Welcome to XPY Keystone. This site is organised as "prepare and install → first start → day-to-day management → troubleshooting and feedback". On your first visit, read it in order; when you hit a specific error, go straight to the matching troubleshooting topic.

> **Which platform does what**: GitHub is the project home; Gitee is the download mirror for mainland China; in-module updates keep coming from Gitee. The releases on both sides should be the same version and the same ZIP, with the SHA-256 checked.

## Pick what you want to do now

| I want to… | Start here | Then |
| --- | --- | --- |
| Understand the project, download channels and how to give feedback | [About the project and feedback](./about) | Go to installation or troubleshooting as needed |
| Install or upgrade the module | [Install and update](./guide/installation) | [First-run checks](./guide/first-run) |
| Open the WebUI for the first time | [First-run checks](./guide/first-run) | Read the certificate, app or backup guides as needed |
| View or sync certificates | [Certificates and Keybox](./guide/keybox) | If something fails, see [attestation troubleshooting](./troubleshooting/integrity-and-soter) |
| Adjust settings for one app only | [App scope](./guide/app-scope) | Change one setting at a time and re-test |
| Save configuration or restore a state | [Backup and restore](./guide/backup) | Confirm the backup source and the restore scope first |
| An integrity test is failing | [Attestation, KeyMint and SOTER troubleshooting](./troubleshooting/integrity-and-soter) | Work through the branches — do not treat these as one error |
| I do not know which category my error is | [Troubleshooting index](./troubleshooting/) | Collect the environment, error and reproduction details |
| I just want a short answer | [FAQ](./faq/) | File feedback if it is still unresolved |

## Suggested reading order

### First time using it

1. [Install and update](./guide/installation): confirm the download channel, the install ZIP and the reboot flow.
2. [First start and connection status](./guide/first-run): wait for initialisation to finish and tell the download path apart from the cloud API status.
3. [Certificates and Keybox](./guide/keybox): look at the current state before deciding whether to sync or roll back.
4. [App scope and identity binding](./guide/app-scope): configure only the target apps and re-test one at a time.
5. [Backup and restore](./guide/backup): note what a backup covers and protect the private key material.

### When something goes wrong

Read the [troubleshooting overview](./troubleshooting/) first to judge how far the problem reaches, then jump to the specific topic; for quick questions, check the [FAQ](./faq/) first.

| Category | Typical symptoms | Recommended page |
| --- | --- | --- |
| Download / install / update | Interrupted download, checksum mismatch, install failure, version unchanged, no update button | [Install and update](./guide/installation) |
| Initialisation / WebUI | Blank home page, initialisation stuck, cloud not connected, service status abnormal | [First start and connection status](./guide/first-run) |
| Certificate / sync | Expired certificate, sync timeout, status unchanged, parse or match errors | [Certificates and Keybox](./guide/keybox) |
| A single app | App not listed, scope not taking effect, identity binding abnormal, confusion between multi-user instances | [App scope](./guide/app-scope) |
| Integrity / KeyMint / SOTER | Test failure, Unknown Attestation Key, SOTER errors, app-source warnings | [Attestation troubleshooting](./troubleshooting/integrity-and-soter) |
| Problems after restore or update | Backup failure, state changes after restore, need to roll back | [Backup and restore](./guide/backup) + [troubleshooting overview](./troubleshooting/) |
| I cannot tell which layer the problem is in | Hard to separate one app from a system service or a network problem | [Troubleshooting overview](./troubleshooting/) |
| Preparing screenshots, logs or a diagnostics package | Organise and redact material before submitting | [Preparing diagnostics and feedback material](./diagnostics) |

## One method for every problem

**Observe first, then judge; change a small thing, then re-test; finally put the evidence together.**

1. Record the device environment, module version, full error and when it happened.
2. Check the WebUI status, certificate expiry and the state of the relevant services.
3. Judge how far the problem reaches: one app or several; a single test or the module diagnostics as well.
4. Make one reversible change at a time and re-test after each step.
5. If you cannot pin it down, keep the current state and your backups, export redacted diagnostics and report back.

Never clear KeyMint persistent state because of a single test result, and never post the Keybox, private keys or a full key backup in a public place.

## Project links

- [GitHub project home, releases and issues](https://github.com/YDYBXPY-x/xpy-keystone)
- [GitHub releases (main releases)](https://github.com/YDYBXPY-x/xpy-keystone/releases)
- [Gitee releases (download mirror for mainland China)](https://gitee.com/ydybxpy/xpy-keystone/releases)
- [GitHub issues (preferred feedback channel)](https://github.com/YDYBXPY-x/xpy-keystone/issues)
- [Gitee issues (backup feedback channel)](https://gitee.com/ydybxpy/xpy-keystone/issues)

> The module's update manifest `update.json` keeps pointing at Gitee, and everyday device updates should use the Gitee download first.

## Version and scope

This site describes the general logic of the UI, and fields change between module versions. Where a specific button name matters, trust the WebUI on your device; where versions differ, check the release notes for that GitHub release first. Results also depend on the device, ROM, root solution, certificate and server-side decisions, so this documentation does not promise any particular test outcome.

Before reporting anything, remove accounts, access tokens, Keybox private keys, device serial numbers and other personal information.
