# Backup and restore

Backups preserve a recoverable state before you change configuration or update the version. Different backup types contain different things; a full backup may hold the Keybox private key, app configuration or KeyMint-related data, and must be protected as a sensitive credential.

## When to back up

- Before updating the module.
- Before changing certificates, app scope or identity bindings.
- Whenever the device is healthy and you want a restore point.

Create backups while the device state is stable, and note the time, the module version and what the backup is for.

## Creating a backup

1. Open the backup feature in the WebUI.
2. Read what the interface says the backup contains and where it is saved.
3. Confirm the device has enough space and choose the backup type you need.
4. When it finishes, note the backup time, the source device, the module version and what it contains.
5. Keep it only in a controlled, private location on your own device; never attach it to an issue or a chat.

## Checks before restoring

A restore overwrites or replaces part of the current state. Confirm each of these first:

1. Which device, point in time and module version the backup comes from.
2. Whether the current symptoms and diagnostics have already been saved.
3. Whether you are restoring configuration, certificates or the full state, and whether that scope matches the problem.
4. Whether the current state has also been saved elsewhere, so you can fall back if the restore fails.
5. Whether the interface mentions a reboot or other follow-up steps.

## Restore principles

- When a certificate sync fails, prefer the certificate rollback the WebUI supports rather than restoring the whole system/key state.
- Never delete KeyMint persistent data or clean the OMK directory because of a single status message.
- Restore one clearly defined scope at a time, then check the WebUI status and the target app.
- If a restore fails, keep the original files and logs, stop overwriting repeatedly, export diagnostics and investigate.

## Common backup problems

### The backup feature or options are missing

The entry point and the supported backup types follow the WebUI of the installed version. First confirm the module version and that the page loaded fully; do not infer a missing feature from screenshots of another version. If the entry really is absent, note the version and page state and report it.

### The backup fails, the file is too small, or the file is missing

Note the WebUI message, the time and the target save location; check the device's free storage and the path the file manager shows. Do not treat an unfinished or unrecognisable file as a valid backup. If the module offers verification or a backup list, confirm completion there; if it does not, keep the original file and report it rather than renaming it into a "valid" backup.

### The backup comes from another device or a much older version

Before restoring, confirm the source device, time and module version. Key state on different devices can be tied to that device; restoring across devices can leave app keys or attestation state broken. If compatibility is unconfirmed, do not overwrite the current state directly.

### The WebUI or app state changes after a restore

Note the version, the state and the restore scope before and after. If you have a pre-restore copy, roll back the way the interface supports; keep the original backup and logs, and avoid restoring several backups from different points in time in a row.

## Storing backups

Keybox files and full key-state backups are highly sensitive: never upload them to public repositories, issues, group chats, public cloud storage or third-party diagnostics services. When sharing diagnostics, provide only redacted errors, status and reproduction details.
