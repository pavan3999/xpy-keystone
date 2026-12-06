# Install and update

This page covers where to get the module package, how to install it, and which download path in-module updates take.

## Which platform does what

- **GitHub**: project home, documentation and main releases.
- **Gitee**: the download mirror for mainland China; release packages are synced at the same version as GitHub.
- **In-module updates**: the `zipUrl` and `changelog` in `update.json` keep Gitee addresses, for devices in mainland China.

Everyday device updates should use Gitee first; check the GitHub release when you need to confirm the main release record or read the full release notes. Publishing should use the same ZIP, with the SHA-256 compared across both platforms.

## Checks before installing

Before you start, confirm:

1. The device meets the Android version and architecture requirements in the current release notes.
2. A root manager that supports the Magisk module format is installed.
3. What you downloaded is the complete XPY Keystone module ZIP, not a source archive or a compressed web page.
4. You have read the release notes for that version; before upgrading, save whatever you want to keep by following the [backup and restore](./backup) guide.
5. Devices, ROMs, kernels and root solutions differ, so feature state and attestation results may differ too.

## Fresh install

1. Download the matching version ZIP from the [Gitee download mirror](https://gitee.com/ydybxpy/xpy-keystone/releases/latest); the [GitHub releases](https://github.com/YDYBXPY-x/xpy-keystone/releases/latest) page shows the main release.
2. In KernelSU / Magisk, choose "Install from storage" or the equivalent local module install entry.
3. Select the downloaded ZIP and wait for the install log to finish; confirm the manager reports success.
4. Reboot the device when the manager asks.
5. Open the module WebUI and work through the [first-run checks](./first-run).

## Updating an existing install

### The manager shows an update entry

If the manager reads the module update manifest and offers an update, follow the manager's flow. The module update manifest keeps fetching the package from Gitee.

### The manager shows no update entry

1. Confirm your current version is older than the target version and read the new release notes.
2. Download the target version ZIP from Gitee releases; check the version and hash against the main GitHub release if you need to.
3. Install the local ZIP through the module manager.
4. Reboot when prompted, then check the module version and status in the WebUI.

Never treat the "Source code" archive on the GitHub/Gitee web page as a module package.

## `No content provider: content://...`

This usually means the file manager handed the module manager a temporary `content://` address. Save the ZIP to local storage on the device, then pick that ZIP directly from the manager's "Install from storage" entry.

## Checking the downloaded file

1. Confirm the file is the module ZIP attached to a release, not a source archive.
2. Confirm the file name, release tag and target version agree.
3. If the release ships a `.sha256`, compute the ZIP's hash with a trustworthy local tool and compare.
4. If the download was interrupted, the file size looks wrong or the hash does not match, download it again before installing.

Do not infer what a file is from the name the web page shows; trust the attachment and the checksum.

## Checks after installing

Confirm in order:

1. The module manager shows the module installed and enabled.
2. You have rebooted as the manager asked.
3. The WebUI opens and the home page shows the target module version.
4. The first initialisation or background sync has finished.
5. Certificate or cloud status has a definite result; do not read a briefly empty field as an install failure.

If a step does not look right, note the exact step and what it showed, then see the [first-run checks](./first-run).

## Common install failures

### The manager reports a ZIP parse or format error

Check the download source and integrity again and confirm you selected the module release asset. Download again and compare the hash (if one is provided); never rename a web source archive into a module ZIP.

### The manager says install completed but no module entry appears

Check whether the manager supports this module format, what the final install log line says, and whether the module list has refreshed; reboot as the manager requires and check again. When reporting, include the manager name and the last error in the install log.

### The WebUI opens but the status does not update

First confirm the reboot finished and check the first-initialisation state; record the module version and the status page results. If the page version differs from the manager's, check that you opened the WebUI of the right module.

## Problems after an update

Build a timeline first: version before upgrading → install time → whether you rebooted → when the first problem appeared → the current error. Then:

1. Check that the module is enabled in the manager.
2. Confirm the installed target version and that the reboot happened.
3. Export the current diagnostics and keep your existing backups.
4. Go to the topic that matches the symptom.
5. If you need to go back, use the module manager and whatever backup or rollback the current version supports; if you are unsure what a restore covers, stop rather than deleting persistent data.
