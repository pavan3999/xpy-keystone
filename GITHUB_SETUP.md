# GitHub project setup and platform roles

## Repository roles

- GitHub repository `YDYBXPY-x/xpy-keystone`: project home, main branch, documentation source, GitHub Pages, issues and main releases.
- Gitee repository `ydybxpy/xpy-keystone`: mirror of the GitHub content, download releases for mainland China, and the in-module update path.
- Update policy: the module's `update.json` keeps the Gitee `zipUrl` and `changelog`. Everyday device updates use Gitee first.

## First-time setup

1. The GitHub repository uses `master` as its default branch.
2. Under Settings → Pages → Build and deployment, set Source to **GitHub Actions**.
3. Under Settings → Secrets and variables → Actions, set `GITEE_TOKEN`.
4. Under Actions → General, allow workflows to write what a release needs, and keep to the minimal `contents: write` permission the workflow declares.
5. Run `Deploy documentation to GitHub Pages` and confirm the home page and topic pages are reachable.

## Day-to-day sync

1. Commit documentation or home-page changes to GitHub first.
2. Confirm the GitHub Actions build passes.
3. Sync the same commit to the Gitee mirror.
4. For a new version, publish the GitHub release first, then sync the same ZIP, notes and SHA-256 to Gitee.
5. After each sync, compare the target branch commits and the release asset hashes on both sides.

## Change notes

- Keep the Gitee addresses in `update.json` unchanged unless the maintainers explicitly decide otherwise.
- Never commit `node_modules/`, VitePress build output or SSH private keys to the repository.
- Never write access tokens into the README, issues, release notes or workflow logs.
- Manage issues on GitHub first; Gitee keeps a backup entry point for access from mainland China.
