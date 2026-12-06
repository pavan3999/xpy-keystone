# App scope and identity binding

App scope decides which apps the module's features cover. SOTER identity binding decides which local identity configuration a target app uses. The two are related but they are not the same setting.

## When you need to change the scope

Only adjust it when a feature has to apply to a particular app, or when troubleshooting clearly points at app coverage. If the problem affects every app or a system service, check [first start and connection status](./first-run) and [attestation troubleshooting](../troubleshooting/integrity-and-soter) first.

## Adjusting a single app

1. Open the app scope page in the WebUI.
2. Find the target app by name or package name, and make sure you have the right instance for that Android user / work profile.
3. Note the current tick state, so you can roll back.
4. Change only the scope or identity binding that app needs, then save.
5. Restart the target app or the device as the page instructs.
6. Re-test the target feature and confirm no other app has started misbehaving.

Change one thing at a time; do not enable unrelated apps in bulk, or you will not be able to tell which setting changed the result.

## Scope versus SOTER identity

- **App scope**: controls whether the module's features cover an app.
- **SOTER identity binding**: picks or assigns an identity configuration for an app.
- **Local random identity**: if the current version offers it, confirm the local identity feature is enabled before assigning the identity an app needs.

Treating these three as one switch can leave an app without the configuration you expected. Check them one by one against [attestation, KeyMint and SOTER troubleshooting](../troubleshooting/integrity-and-soter).

## The app still does not take effect

Confirm in order:

1. The target app and the Android user instance are right.
2. The target app has been added to the scope it needs.
3. If the feature involves SOTER, an identity binding exists and the local identity is usable.
4. You restarted the app as instructed; if the interface asks for a device reboot, reboot the device.
5. You are testing the right feature — do not judge it by a different kind of attestation result.

## Common problems

### The app cannot be found

- Confirm the app is installed and has been started at least once (if an installer is still working, refresh the list later).
- Check whether another copy is installed under a different Android user, work profile or multi-user space.
- Try searching by app name or package name, and note the entries that actually appear.
- If the target app is still missing from the list, report the module version, the package name and the user-space details.

### The app still does not take effect after saving

1. Reopen that app's scope page and confirm the configuration is still there.
2. Confirm you acted on the app instance under the correct Android user.
3. Check whether the feature also needs a separate SOTER identity binding.
4. Fully close and reopen the target app; if the interface asks for a device reboot, reboot as instructed.
5. Re-test with the same feature and record the result.

### The configuration stops matching after the app updates or is reinstalled

Confirm the package name, the user space and the currently installed instance; re-check whether the scope and identity binding still point at the target. Do not wipe every app's configuration because of this.

### The target app has scope, but other apps are affected too

Note which apps were in scope before and after the change, restore the unrelated apps to their original values, and then check one related setting again. If the effect goes wider than expected, roll back the last change first and save diagnostics.

## Rolling back

Restore the scope and identity binding you recorded before the change, save, then restart and re-test as instructed. If you do not remember the original values, stop making further changes and check your backups or existing notes first, so that repeated switching does not widen the impact.
