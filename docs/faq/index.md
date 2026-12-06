# FAQ and quick fixes

This page is grouped by the stage at which people hit a problem. Each entry gives the answer first, then the order to check things in; if a problem spans several layers, use the [troubleshooting overview](../troubleshooting/) to collect information before going to a topic page.

## 1. Download, install and update

### Where should I download the module from?

GitHub is the project home and the source of main releases; Gitee is the download mirror for mainland China. Everyday device updates should use Gitee, and the `zipUrl` and `changelog` in the module update manifest `update.json` keep Gitee addresses. The same-version releases on both sides should be the same ZIP with the same SHA-256.

### How do I know the download is the module package?

Download `XPY-Keystone-*.zip` from the assets of the matching release. Do not pick the `Source code` archive the GitHub/Gitee page generates. If the release provides a `.sha256`, check the downloaded file with your system tools; if the check fails, download it again rather than installing an incomplete file.

### The manager shows no update button

1. Note the current module version and the newest release version.
2. Confirm the manager supports native module updates and can read the update manifest.
3. The Gitee address in the update manifest should be reachable from the device's network.
4. If the manager still shows no entry, download the target ZIP from Gitee releases and install it manually.

Managers differ in when they check for updates and what they show; a missing button does not mean the package is broken.

### Installing shows `No content provider: content://...`

Save the ZIP to local storage on the device, then pick the file directly from the "Install from storage" entry in KernelSU / Magisk. When another app passes a temporary `content://` address through "Share" or "Open with", the manager may not get lasting read permission.

### Install says success, but the WebUI has not changed

First confirm the module version installed in the manager matches the ZIP you chose, then reboot as the manager asks. Reopen the WebUI after the reboot and check the module version on the home page. Do not install several versions in a row; if it still does not match, provide the install log, the module version and the manager version.

### After an update the module shows as disabled or a service is abnormal

Note the full status text, the version before and after, whether you rebooted, and the module manager. Check whether the module entry is enabled, and whether the system finished rebooting and mounting the module. If it stays abnormal, export diagnostics first rather than deleting the module state directory or resetting KeyMint data.

## 2. First open and the WebUI

### Home page fields are empty, show a dash, or have no data yet

While the first initialisation and background sync are still running, fields can be empty for a while. Wait for the interface status to finish, then refresh. If initialisation has ended and they are still empty, note the module version, the field names and the home status, and check the certificate page and diagnostics.

### The WebUI will not open, or the page is blank

1. Confirm the module is installed and enabled in the manager.
2. Reboot following the install flow, then open it from the WebUI entry the manager provides.
3. Note whether the page failed to load, is blank, or shows error text, and save the time.
4. If it only happens in a particular browser or manager, note the app name and version and compare with other entry points.
5. Export redacted diagnostics and report it. Do not blame the certificate for a blank page or clear persistent state.

### The version the page shows differs from what is installed

Confirm whether you rebooted, whether you installed the target ZIP through the manager, and whether you opened the WebUI belonging to the current module entry. When filing an issue, give both the version the manager shows and the version the WebUI shows.

### Cloud status says not connected, but the module opens fine

The module UI opening and the cloud API being reachable are two different things. Check the device network and the full cloud status in the WebUI first, then note the last time it worked. Module package downloads go through Gitee, while the WebUI cloud API goes to the service the module is configured for; test and describe the two paths separately.

## 3. Network and sync

### Cloud sync fails or times out

1. Check whether the device can reach the internet normally; switching networks is only a comparison test.
2. Confirm the module finished installing and rebooting, and check whether the WebUI is syncing in the background.
3. Note when the sync started, its final state, the full error and whether it ever succeeded.
4. Do not tap repeatedly while the sync task is running; wait for the current state to end clearly.
5. After a failure, keep the existing valid certificate and logs, and export redacted diagnostics.

### The page sits on a progress state or shows a background sync

Some initialisation tasks run in the background, so page progress and certificate details may not refresh together. Wait for the status to update before checking the sync result. Do not re-run initialisation or clean the certificate directory just to make the progress bar move.

### Gitee downloads are slow, fail, or the link will not open

First confirm you are opening a release asset link rather than the source archive; try again after switching networks. Check the main GitHub release when you need to confirm the version. The device update manifest keeps using Gitee, and a download fault does not mean the WebUI cloud API is faulty.

## 4. Certificates and Keybox

### The certificate shows expired, invalid, or not applied

Note the certificate status, the expiry, the current module version and the sync result. Check the page state against the [certificates and Keybox guide](../guide/keybox); if you need to sync, use the action the current WebUI version offers and wait for it to finish. Do not edit the live Keybox file directly.

### The sync succeeded but the status has not changed

Confirm the page is showing the state the device actually uses, not the history list; note when the sync finished and refresh the WebUI. If the status is unchanged, keep the sync result and diagnostics; do not keep downloading or switching between several certificates.

### Keybox chain or private-key match error

Keep the full error text, the sync time and the original files. A match error means the current material failed the module's check: stop writing repeatedly, export redacted diagnostics and report it. Do not post the XML or private key to an issue.

### How do I roll back a certificate?

First confirm which version you need to restore and that a rollback copy exists, then use the rollback feature the WebUI of that version offers. Afterwards, check the current certificate status, the expiry and how the target app behaves. Do not overwrite the live file by hand; if the rollback fails, stop and keep the logs.

### Can a Keybox be attached as diagnostics?

No. A Keybox contains a private key, and both the complete file and any backup containing it are sensitive. Submit only redacted status, error text and the parts of a diagnostics package you have confirmed hold no keys.

## 5. App scope and SOTER

### Only one app does not take effect

Check that app's Android user instance, whether the scope is enabled, whether the app needs a restart, and whether the relevant identity binding exists. Change one thing at a time and re-test; when other apps are fine, do not change global configuration first.

### Every app is affected

Check the overall module state, the KeyMint/Keystore2/TEE service states and the most recent module or system change. A global fault and a single app's configuration are investigated differently, so collect module diagnostics before adjusting settings.

### Is a SOTER error the same as a certificate error?

No. SOTER identity, app binding, KeyMint attestation and integrity verdicts are different stages. Follow the error text into the [attestation, KeyMint and SOTER topic](../troubleshooting/integrity-and-soter), and do not use one check's result in place of another's.

### What is the difference between a local random identity and assigning an app identity?

If the current version offers both, they are separate settings: the local identity feature has to be enabled, and the target app also needs an identity assigned to it. Check with the [app scope guide](../guide/app-scope); do not conclude an app is bound just because one switch is on.

## 6. Integrity tests and attestation keys

### An integrity test does not pass

First confirm the test app's version and install source and record the exact failing items, then check whether the certificate was applied successfully and what the module state is. An integrity verdict is not a KeyMint service health check, and the server-side decision can change as well. Re-test item by item following the [topic guide](../troubleshooting/integrity-and-soter).

### It shows `Unknown Attestation Key`

This means the detection tool did not recognise the attestation key, and it can also be affected by the tool version or its detection path. Compare with the KeyMint/Keystore2 state in the module diagnostics and with other test results. With only this one line, do not clear Play data, reset key state or factory reset.

### A test app requires installing from Google Play

That requirement concerns the test app's own version source, not the download channel for the XPY Keystone ZIP. XPY Keystone device updates still use Gitee; install or update the test tool following that app's own instructions.

### Can attestation results be guaranteed to pass?

No. Results depend on the device implementation, ROM, root state, certificate, app version, configuration and server-side policy. This documentation gives steps for narrowing a problem down, not a promise about any test result.

## 7. Backup and restore

### Where should backup files be kept?

Only in a controlled, private location on your own device, with the time, the device and the module version noted. Do not upload them to public cloud storage, issues, group chats or logging services.

### What should I check before restoring?

Check the backup source, time, module version and what it restores; save the current error and diagnostics; confirm the scope you are restoring and prepare a fallback copy. For certificate problems, prefer a certificate rollback rather than restoring the whole key state to fix one failed sync.

### New problems appear after a restore

Stop overwriting anything further, keep the original backup and the restore log, and note the state before and after. Restore your original configuration from a known fallback copy, or export diagnostics and ask for help; do not delete the original backup.

## 8. Feedback and versions

### What should an issue include?

At minimum the module version, device model, Android/ROM, root solution and version, the full error, when it happened, reproduction steps, how far it reaches, and the actions you tried with their results. Upload only redacted screenshots or diagnostics. For the exact collection order, see [preparing diagnostics and feedback material](../diagnostics).

### Should I report on GitHub or Gitee?

Prefer GitHub issues; if GitHub is hard to reach from mainland China, use Gitee issues. GitHub is the record of truth for versions, and Gitee provides the download mirror.

### How do I describe "it suddenly broke"?

Add the last time it worked, any recent system/module/manager upgrade, network changes, certificate or scope changes, and whether only one app is affected. Record the results item by item following the troubleshooting index, and do not make several changes at once that you cannot roll back.

## The buttons or fields differ from this documentation

The interface changes between module versions: check which module version the WebUI shows, then read the release notes of the matching GitHub release. Do not hunt for buttons from old screenshots that no longer exist; attach a screenshot of the current page and the version number when reporting.

## Is my problem in scope for support?

First confirm whether the problem relates directly to a module feature, and note whether the module is enabled properly and whether the WebUI can read the status. Limits inside third-party apps, ROM/root differences and server-side decisions can all affect the result; when describing it, keep the module's report, the system service state and the app-side message apart.

## What other common problems might I hit?

- **The package download is interrupted or fails its check**: download again from the release assets and verify the `.sha256` (if that version provides one); never install an incomplete package.
- **The problem only appears after a reboot**: note the state before and after, the module and system versions, and whether you upgraded or changed configuration.
- **Results change after switching networks**: record the Gitee download, the WebUI cloud connection and the target app's access separately; they are not one path.
- **The problem is intermittent and will not reproduce**: note when it happened and what you were doing; avoid changing settings repeatedly, which can destroy the conditions that reproduce it.
- **The diagnostics package is too big or holds sensitive data**: check the contents and submit only the parts relevant to the problem, with sensitive data redacted; never send a full key backup.
- **It is still abnormal after a rollback**: confirm you restored the configuration you recorded earlier and whether the interface still asks for a reboot; keep the diagnostics from before and after the restore.

## Still not resolved

Start with the [troubleshooting overview](../troubleshooting/) and put together the environment, error, how far it reaches and the steps you tried; for certificate, SOTER or integrity problems, go to the matching topic. Before reporting, remove accounts, access tokens, device serial numbers and all private key material.
