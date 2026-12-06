# First start and connection status

This page helps you tell "initialisation still running" apart from "initialisation finished but something is wrong". After the first start, watch the status first; do not reinstall or wipe data just because a field is briefly empty.

## First open

1. Complete the reboot step in [install and update](./installation).
2. Open the module WebUI and note the module version and status text on the home page.
3. Keep the device online during the first initialisation and let the page status update.
4. Once initialisation ends, check the cloud connection, certificate status and the relevant service states.
5. If you want to configure more, check the certificate status first, then set up app scope as needed.

How long it takes and which fields appear depend on the version and the device; trust the status messages in the current WebUI.

## Home page fields are empty or show a dash

**First work out whether initialisation is still running.** If the page shows initialising or a background sync, wait for it to finish and then refresh.

If initialisation has already finished:

1. Note the current module version, the home status and the names of the empty fields.
2. Confirm the module is installed and enabled, and that you rebooted as the manager asked.
3. Check the [certificates and Keybox](./keybox) page for a valid status or an error message.
4. If the fields stay empty, export redacted diagnostics and attach the time and a screenshot when you report it.

## Cloud status shows not connected

Tell these three kinds of network problem apart first:

- **Module package download failure**: the manager reading the Gitee release / `update.json`.
- **WebUI cloud not connected**: the module reaching its configured cloud API.
- **The target app's own network failing**: decided by the app, the system network or its server.

Check in order and refresh the status after each step:

1. **Network availability**: confirm the device's network is working; if the problem only appears on one Wi-Fi or mobile network, switch networks once as a comparison and note the result.
2. **Module state**: confirm the module is enabled and you have rebooted, and note the full status text in the WebUI.
3. **Initialisation state**: if the page shows a background initialisation or sync, wait for the current task to finish instead of triggering it again.
4. **Sync result**: check whether the last sync completed and whether the page shows an error code or error text.
5. **DNS or service-unreachable clues**: if several module cloud requests time out on the same network, record the network type, carrier/router environment and time; do not make changing system DNS, certificates or root settings your first move.
6. **How far it reaches**: note whether the problem is constant or intermittent, what changed after switching networks, and whether module downloads are affected or only cloud sync.
7. **Report it**: if it still will not connect, export redacted diagnostics and submit the device environment, module version, time and error text.

In-module updates use Gitee addresses; module downloads, the WebUI cloud connection and the target app's own networking are different paths, so say which one you mean.

## Initialisation status does not change for a long time

1. Note the current page text, the progress (if shown) and the start time.
2. Check the device network and whether the module was just installed or upgraded.
3. If the status clearly shows a background sync, avoid tapping initialisation again or rebooting repeatedly.
4. If the status never reaches a final result, capture the page and export diagnostics, then report the module version and timeline.

Do not delete sync files or clean the certificate directory just because progress has not moved for a short while.

## Service status abnormal

If KeyMint, Keystore2, TEE / StrongBox or the module status is abnormal:

1. Capture the status page and note when the problem started.
2. Compare the module version, Android/ROM, root solution and recent changes.
3. Check whether you just upgraded the module, changed certificates or updated the system.
4. Prefer exporting diagnostics and working through the matching topic.

Do not delete the OMK data directory or clear KeyMint persistent state just because a status label looks wrong; that kind of action can affect existing app keys. If you need to restore, back up first and confirm what the restore covers.

## Suggested order after the first start

- Check the [certificates and Keybox](./keybox) status first.
- Set up [app scope](./app-scope) only when you need it.
- Once the configuration is settled, make one controlled [backup](./backup).
- When an attestation or app error appears, go to [attestation troubleshooting](../troubleshooting/integrity-and-soter).
