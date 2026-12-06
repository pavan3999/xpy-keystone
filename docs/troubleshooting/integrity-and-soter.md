# Attestation, integrity checks and SOTER troubleshooting

This topic separates results that are easy to confuse: integrity assessments such as Play Integrity, KeyMint/Keystore2 key and certificate state, attestation key identification, SOTER app identity and app scope. They are related, but they are not the same check.

## Before you start: record a baseline

Save the following before adjusting anything:

- Module version, root manager and its version, Android / ROM version, device model.
- Test app name, version and install source (only when that app is relevant).
- The full error text, the exact failing item, when it happened and the last time it worked.
- Whether one app, several apps or every app is affected.
- Whether you recently updated the system or module, synced or switched certificates, or changed scope or SOTER identities.
- The relevant KeyMint, Keystore2, TEE/StrongBox and certificate states in the WebUI.

Do not change several settings first. Run the same test again as a baseline and confirm the symptom repeats.

## Quick triage

| What you see | Where to look first |
| --- | --- |
| Only one integrity test app reports failure | Test app version/source, the failing item, the app's own cache or compatibility |
| Several tests give odd integrity results, but module service states look normal | Certificate state, device/ROM, configuration and server-side decisions |
| `Unknown Attestation Key` appears in only one old tool | The tool's detection path or version compatibility |
| Module diagnostics also show a KeyMint/Keystore2 service fault | System service / module state; save diagnostics before acting |
| Only one everyday app reports SOTER errors | App scope, SOTER identity binding and the target app's state |
| Several apps report SOTER errors at once | Overall module state, the local identity feature and system service state |
| The certificate page reports a chain, parse or match error | Go to [certificates and Keybox](../guide/keybox) and keep the original files and logs |

## Branch A: Play Integrity or another integrity test fails

A failed integrity assessment does not by itself mean KeyMint key generation failed, and it does not automatically mean every module service is broken.

### Checks

1. **Confirm the test program itself**: note its name, version and source. If a test program explicitly requires the Play Store build, use that program's official build. This checks the test tool only; it does not affect XPY Keystone module packages continuing to download from Gitee.
2. **Record the exact failing items**: distinguish the individual results the test shows; do not just write "it failed". Keep a screenshot of the results and the time.
3. **Confirm the module state**: check the module version, certificate state and relevant service states in the WebUI.
4. **Separate the single case from the general one**: re-test once with the same tool, and note whether other tools or everyday apps show the same thing.
5. **Check for conflicting configuration**: look for another module managing the same attestation or injection features. Adjust items one at a time only where you can clearly roll back, ruling out one suspect before re-testing.
6. **Continue from the result**: if module diagnostics are also abnormal, submit redacted diagnostics first; if only one test tool is abnormal, note the compatibility clue; if several independent tests fail consistently, attach the certificate and system state when you report.

### Cache operations with side effects

Clearing Play Store or Play services data resets local state and may require signing in again or re-initialising; consider it only when there is real evidence of an app data/cache fault, and confirm first that you can recover the account. It is not a general fix for integrity failures, and it cannot guarantee a change in the server-side verdict. Do not clear several apps' data at once because of one failed test.

## Branch B: `Unknown Attestation Key`

This text means the current test program did not recognise the attestation key it expected. It can relate to the tool version, how keys are identified, or the test's own implementation; on its own it does not prove the KeyMint/TEE service has stopped working.

1. Update and note the test tool version, then re-test following that tool's instructions.
2. Check the KeyMint/Keystore2 state in the module diagnostics and the state on the certificate page.
3. Cross-check against another current detection tool or a real feature inside an app, and note the differences.
4. If the module itself reports key generation failure, certificate chain parse failure or a certificate/private-key mismatch, go to the [certificates and Keybox guide](../guide/keybox) and save the full error and the time.
5. If only one old tool prints `Unknown Attestation Key`, list tool compatibility as something to verify; do not clear system data, reset keys or factory reset.

## Branch C: KeyMint, Keystore2 or TEE state abnormal

Save the evidence first for these; do not restore or wipe persistent state straight away.

1. Note the name of the abnormal service, the status text and the time in the WebUI.
2. Note when the module was last installed, the system last updated, certificates last switched or the device last rebooted.
3. Export the module diagnostics, confirm they hold no private keys, and keep them.
4. If the fault appeared right after a system or module change, note the order of changes; do not roll back several things at once.
5. If the fault persists, submit the diagnostics and reproduction steps; before any restore, check the [backup and restore](../guide/backup) page to confirm what the restore covers.

Do not delete the OMK folder, the live Keybox or KeyMint persistent data because of a service status label; that data can be tied to existing app keys.

## Branch D: SOTER service abnormal or an app reports SOTER errors

SOTER identity, app scope and KeyMint attestation are different stages. A SOTER error on its own does not prove the certificate is invalid.

### Only one app reports errors

1. Confirm you have the right app instance under the right Android user / work profile.
2. Check whether the app is in the scope it needs.
3. Check whether that app has a SOTER identity binding.
4. If the current version offers local random identities, check the local identity feature and the app's assignment separately; they are two independent settings.
5. Note the original settings, change one item at a time, restart the target app as instructed and re-test.

### Several or all apps report errors

1. Check the overall module state and the relevant service diagnostics.
2. Check whether local identities, scope or the module version were changed at the same time recently.
3. Save the current binding state first; do not reassign or clear every identity in bulk.
4. If module diagnostics are abnormal, collect them under the system/module service branch; if only the identity feature is abnormal, restore or verify bindings app by app.

### Re-testing and rolling back

After each adjustment, test with the same app and the same feature. If the result gets worse, restore the old values you recorded; do not pile on more identities or global options.

## Branch E: the test app's version or source does not meet the requirements

If a detection app requires the official store build, the app's source affects the test program's own behaviour. Note the app name, version and source, then update or reinstall it following that app's instructions. This check has nothing to do with the XPY Keystone ZIP download channel: in-module updates still come from Gitee.

## When to file an issue

If it is still abnormal after the baseline checks and one minimal re-test, you can submit:

- Module version, device model, Android / ROM, root manager and version.
- Test app name, version and source, plus the full error or failing items.
- When it happened, how far it reaches, and the last time it worked.
- KeyMint/Keystore2/TEE state, certificate expiry and sync results.
- Steps tried, the result of each, and whether you rolled back.
- Redacted screenshots or diagnostics.

Before submitting, remove accounts, access tokens, device serial numbers, Keybox XML and any private key material. Do not attach full backups.
