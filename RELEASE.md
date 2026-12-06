# Releases and mirror sync

## Release principles

- GitHub is the project home and the source of the main releases.
- Gitee is the download mirror for mainland China; the same build is published there after GitHub.
- The Gitee `zipUrl` and `changelog` in the module's `update.json` stay unchanged.
- The GitHub and Gitee releases for one version must use exactly the same ZIP, with the SHA-256 checked.

## Pre-release checks

1. Confirm the version number, the release notes and the package file name all agree.
2. Confirm the ZIP unpacks and is a complete module package.
3. Compute the SHA-256 locally and check it against the build record.
4. Check that `update.json` still points at the Gitee update addresses.
5. Prepare the final changelog once; do not hand-write different text for the two platforms.

## Using GitHub Actions

The repository needs a Gitee Actions secret:

- `GITEE_TOKEN`: a Gitee access token that can create releases and upload assets in `ydybxpy/xpy-keystone`.

The workflow uses GitHub's built-in `GITHUB_TOKEN` for GitHub releases, so no SSH private key has to be stored in the repository.

Run **Publish release to Gitee and GitHub** from Actions and fill in:

- `version`: the release tag, for example `beta-v9.14`.
- `asset_url`: a public HTTPS download URL for the final ZIP.
- `changelog`: the same release notes.

The workflow downloads the ZIP, verifies the file header, computes the SHA-256, creates or updates the main GitHub release, then calls the script that syncs Gitee. If a GitHub ZIP for the same version already exists, the workflow compares the SHA-256 and stops when they differ, so it never overwrites a release with a different package. The Gitee script checks existing asset hashes as well.

## Post-release checks

1. The GitHub release for the target version exists, and the ZIP and `.sha256` assets download.
2. The same-version Gitee release holds the same ZIP and checksum file.
3. The SHA-256 of the ZIP on both sides is identical.
4. `update.json` inside the module still points at Gitee.
5. The Gitee download path is reachable from a network in mainland China.

If the workflow succeeds on GitHub and fails on Gitee, check the Gitee token and the upload log, then re-run the same version; the script inspects existing assets so it cannot silently sync different content.

## Documentation site

The documentation is built from the VitePress pages in `docs/`. After a documentation change the GitHub Pages workflow builds and deploys automatically. Locally you can run:

```sh
npm ci
npm run docs:build
```

Once deployment finishes, check the site home page and the routes of the pages you changed.
