# Certificates and Keybox

A Keybox holds the private key and certificate chain used for device attestation. Follow three rules on this page: **read the status first, make changes through the WebUI, and confirm the result after every change**.

## What the page does

The WebUI's certificate / Keybox page shows the current state and runs whichever sync, switch, rollback or validity check the installed version supports. Button and field names differ between versions, so follow the interface on your device.

## Checking the current state

1. Open the certificate or Keybox page in the WebUI.
2. Note the current status, the certificate source, the count, the expiry date and the last sync result (record whichever fields the page offers).
3. If the status is successful and nothing has expired, do not sync again or swap certificates straight away.
4. If the status is failed or expired, or certificates are missing, note the full message and when it appeared, then decide whether to sync.

## Manual sync

1. Confirm the device network can reach the sync service the module is configured for.
2. Use the sync action the current version offers in the WebUI.
3. Wait until the interface shows the sync has finished; do not trigger it repeatedly just because progress has paused.
4. Go back to the status page and confirm the sync result, the current certificate status and its expiry.
5. On failure, save the error text and diagnostics and keep the existing valid files; do not overwrite the live files by hand.

Exactly what gets checked before and after a sync depends on the installed version. If the page reports a chain/private-key mismatch, a parse failure or another error, keep the original state and report it with the error text.

## Switching and rolling back

- Before a change, note the current certificate version and status, and confirm you have a backup.
- Use the switch or rollback entry the current WebUI version offers.
- Make one change at a time and re-check the status and expiry afterwards.
- After a rollback, confirm the expected certificate is back, then test the target app.
- If a rollback fails, stop retrying and export diagnostics; do not edit the live Keybox file by hand.

## Common storage locations

These are known common paths; the actual device may differ with the module version or configuration:

| Purpose | Common path |
| --- | --- |
| Keybox currently used by OMK | `/data/misc/keystore/omk/keybox.xml` |
| Module certificate history pool | `/data/adb/xpy_keybox/store/` |
| Sync rollback copy | `/data/adb/xpy_keybox/keybox.bak.xml` |

These paths are for explanation and troubleshooting. In normal use, prefer the WebUI and do not write to the live files directly.

## Safety and backups

A Keybox contains a private key, and the complete file is a sensitive credential:

- Keep it only in a controlled, private location on your own device.
- Never upload it to public issues, group chats, cloud storage or diagnostics attachments.
- When reporting, share only redacted status, error text and the necessary logs.

## Order for troubleshooting a failed sync

1. Check the WebUI cloud status and the device network; the Gitee download path for the module ZIP and the certificate sync API are different paths.
2. Check the module version, the KeyMint/Keystore2 states and the current certificate details.
3. Record when the sync started and ended, the full error, the page status, and whether this was the first sync.
4. If the interface still shows a task in progress, wait for it to finish clearly instead of triggering it again.
5. If it reports failure, keep the existing files and export redacted diagnostics; do not overwrite the live Keybox by hand.
6. If the page reports success but the status has not changed, confirm you are looking at the active entry rather than a history entry, then refresh and record the result.
7. If it is still abnormal, see the [troubleshooting overview](../troubleshooting/) or the [attestation, KeyMint and SOTER topic](../troubleshooting/integrity-and-soter).

## Common states explained

- **History entries exist but there is no valid current entry**: history means versions were saved before; it does not mean one is applied now.
- **The status still shows the old value after a sync**: record the current entry, the history entries and the last sync result; do not keep switching back and forth. Attach a screenshot if needed.
- **Certificate expiry does not match the test result**: expiry is only one certificate property, and it does not mean a test app or a server will necessarily accept it.
- **A chain parse or private-key match error appears**: keep the original state, stop writing repeatedly, and submit the full error text with the time.
- **The rollback entry is unavailable or the rollback fails**: first confirm whether the current WebUI version offers that feature and whether a rollback copy exists; save diagnostics and do not replace the live files by hand.

## Verifying after a sync

Once you have recorded the sync result, reopen the certificate page and check the current entry and its expiry; if the target app is affected, re-test following the app topic. Do not conclude that a certificate has taken effect just because a download finished or a progress bar completed.
