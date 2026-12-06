# Troubleshooting overview

Start here. Work out which layer the problem is in, then go to the matching topic. The method is: **record a baseline → reproduce once → check the status → make the smallest change → re-test the same thing → roll back if needed → write up the report**.

## 1. Record a baseline first

Before changing anything, save:

- Module version, root manager and its version, Android version, ROM, device model.
- The full error text or status label, when it happened, and the last time it worked.
- How far it reaches: one app, several apps, the WebUI, or a system service.
- Recent changes: module or system upgrade, root manager change, certificate sync or switch, scope or SOTER configuration, network change.
- A screenshot of the current WebUI status and any diagnostics you can export.

**Record before you act** so you can compare states and roll back if needed.

## 2. Pick a path from the symptom

| Symptom | Check first | Topic |
| --- | --- | --- |
| Install fails, no update button, version unchanged after install | ZIP source, manager, reboot, module version | [Install and update](../guide/installation) |
| Blank WebUI, empty home fields, initialisation stuck | Is the module enabled, did you reboot, initialisation/background sync state | [First start](../guide/first-run) |
| Cloud not connected, sync timeout, Gitee asset download fails | Tell the module download path from the cloud API path, then check network and status | [FAQ and quick fixes](../faq/) |
| Certificate expired, sync failed, status not applied | Certificate status, expiry, sync result, errors on the Keybox page | [Certificates and Keybox](../guide/keybox) |
| Only one app cannot use a feature | Android user instance, app scope, identity binding, app restart | [App scope](../guide/app-scope) |
| Several apps or all apps break at once | Overall module state, service state, recent system/module changes | [First start](../guide/first-run) |
| Integrity test fails or `Unknown Attestation Key` | Test tool source/version, KeyMint state, certificate state, which layer the result comes from | [Attestation and app checks](./integrity-and-soter) |
| SOTER service abnormal | Scope, SOTER identity and local identity assignment | [SOTER topic](./integrity-and-soter) |
| State abnormal after an update or restore | Change timeline, backup source, restore scope, rollback result | [Backup and restore](../guide/backup) |
| Not sure which layer the problem is in | Read the [FAQ](../faq/) first, then record and triage with this page | [FAQ](../faq/) |

## 3. Judge how far it reaches

### Only one app is abnormal

Check that app's version, install source (if relevant), Android user / work profile instance, scope and identity binding first. Compare against another app you know works, rather than changing global configuration first.

### Several apps are abnormal

Check the module's overall enabled state, the state of the relevant services, and the last module or system change. If the module diagnostics also report a problem, save the diagnostics first; do not batch-change settings app by app.

### The WebUI or system status is abnormal overall

Confirm the install and reboot flow finished, and note what the page shows and the service states; check whether the problem appeared right after an update, a system upgrade, a root manager change or a reboot. Keep the current data for diagnosis.

### Only a single test reports an error

Confirm the test app's version and install source and record the exact check. The test result, the KeyMint service state and the SOTER app binding sit at different layers and cannot stand in for one another.

## 4. Make the smallest change and re-test

1. Pick the topic closest to the error; do not follow several conflicting guides at once.
2. Change one thing at a time and record the old value, the new value and the time.
3. Restart the target app or the device as the interface instructs.
4. Re-test with the same test, the same app and as similar a network as you can.
5. If nothing improves, restore the old value; if things get worse, stop making changes and keep the diagnostics.

## 5. Things not to do as a first step

- Do not clear Google Play data, factory reset or reset key state because of a single `Unknown Attestation Key` or integrity test failure.
- Do not delete the OMK directory, the live Keybox or KeyMint persistent state over an ordinary network error.
- Do not change PIF, certificates, scope and SOTER settings at the same time; the cause then becomes very hard to identify.
- Do not overwrite the live Keybox file by hand; prefer the sync, switch and rollback flows the WebUI supports.
- Do not upload full backups, Keybox XML, private keys, access tokens or account details to a public place.

## 6. Report template

Copy these fields, fill them in and submit:

```text
Module version:
Device model / Android / ROM:
Root manager and version:
Related app and version (if applicable):
When it happened / last time it worked:
Full error or status text:
How far it reaches (one app / several apps / WebUI / system service):
Steps to reproduce:
1.
2.
3.
Checks already tried and the result of each:
Rolled back:
Redacted screenshots or diagnostics you can share:
```

Check the attachments item by item before submitting and remove accounts, tokens, device serial numbers, Keybox private keys and full key-state backups.

## 7. Project and download links

GitHub is the project home, the issue tracker and the source of main releases; Gitee provides the download mirror for mainland China. The module's `update.json` keeps using Gitee. File [GitHub issues](https://github.com/YDYBXPY-x/xpy-keystone/issues) first, and use [Gitee issues](https://gitee.com/ydybxpy/xpy-keystone/issues) when GitHub is hard to reach from mainland China.
