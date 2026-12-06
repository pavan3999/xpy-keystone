# Preparing diagnostics and feedback material

This page explains how to describe a problem clearly, which diagnostics to pick, and what to check before posting publicly. The aim is to give enough to locate the problem without exposing keys or personal data.

## When to export diagnostics

Collecting diagnostics suits these situations:

- The WebUI shows an error for KeyMint, Keystore2, TEE / StrongBox or a module service.
- Cloud sync fails, or the status simply never updates.
- The same problem reproduces reliably and you have recorded when it happened and the full error.
- You have done the minimal checks in the matching troubleshooting topic and still have no answer.

If the only problem is a slow Gitee download, a page that will not open in the browser, or a one-off test tool warning, a full diagnostics package is not necessarily needed; record the download link or tool version and the error first.

## Collecting it

1. Record the module version, root manager and its version, Android/ROM and device model.
2. Record the affected app's name, version and source (only when relevant), and when the problem happened.
3. Copy the full error text and note how far it reaches: one app, several apps, the WebUI or a system service.
4. Record the reproduction steps, the state before you acted, the result after each action, and whether you rolled back.
5. Use the diagnostics export the module WebUI currently offers, or capture the relevant status pages.
6. Before submitting, check the material for sensitive content; if there is any, share only the necessary, redacted parts.

## Telling network problems apart

- **ZIP download**: record whether the Gitee/GitHub release page or asset is reachable, whether the download was interrupted, and whether the file hash matches.
- **Module cloud connection / certificate sync**: record the WebUI cloud status, when the sync started and ended, its result and the error.
- **The target app's own network access**: record the app's own error and network environment, and do not treat it as the same thing as a module sync problem.

Different paths have different logs and different fixes, so say clearly which one you mean.

## Redaction checklist before submitting

Go through screenshots, logs and attachments and remove:

- Keybox XML, private keys, full key-state backups.
- Accounts, email addresses, access tokens, cookies, passwords or verification codes.
- Device serial numbers, IMEI, Android ID and other identifying device information.
- Personal file paths, notification contents, or app data unrelated to the problem.

A diagnostics package may contain sensitive device information; the person submitting it should check it by hand. Never assume it is safe to post publicly just because the file is called "diagnostics".

## Suggested report format

```text
Module version:
Device model / Android / ROM:
Root manager and version:
Affected app (if relevant):
When it happened / last time it worked:
Full error or status text:
How far it reaches:
Steps to reproduce:
Checks already tried and the result of each:
Rolled back:
Attachments (redacted):
```

## Where to submit

File [GitHub issues](https://github.com/YDYBXPY-x/xpy-keystone/issues) first; use [Gitee issues](https://gitee.com/ydybxpy/xpy-keystone/issues) when GitHub is hard to reach from mainland China. Before submitting, you may want to re-read the [troubleshooting overview](./troubleshooting/) and [about the project and feedback](./about).
