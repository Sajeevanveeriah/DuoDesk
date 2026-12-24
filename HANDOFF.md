# DuoDesk handoff

Develop a cross-device desktop-sharing application derived from TwinDesk.

## 24 December 2026 | Patch Electron packaging tools on all three platforms

Use Node.js 22 or later for packaging. The macOS, Linux and Windows builds use patched tar and minimatch releases and resolve app-builder-lib to semver 7.8.6. Audit each platform lockfile separately from the root. The updated npm lockfiles returned no known vulnerabilities in the 24 December audit.

## Dependency update, 12 December 2026

The `fix/dependency-advisories-20261212` branch upgrades the desktop WebSocket package to 8.23.2. The root and macOS manifests now use Electron 44.12.2. Windows and Linux use Electron 43.9.2 and Electron Builder 26.18.0. Electron 43 preserves the clipboard APIs used on Windows and Linux; Electron 44 removes those APIs. Migrate those clipboard calls before the Electron 43 support window ends in January 2027.

The fast file transfer test needs OpenSSL. On Windows the test runner also searches the installed Git for Windows tools without changing the user or system path. The root audit fell from 41 findings to zero after the unused Netlify CLI was removed and the remaining packages were updated. The Windows and Linux audits fell from 25 to 12 each; macOS fell from 14 to 12. Each remaining desktop audit reports one high and eleven moderate findings in packaging dependencies. Stable Electron Builder does not yet accept the patched major versions of tar and minimatch. The full website audit and all five audits excluding development dependencies reported no findings. The website manifest, hosted checks, signing and release configuration are unchanged.

Script-disabled clean installs passed for all five lockfiles. The 44 root tests, macOS preload and geometry fixtures, 28 mocked website tests, static website validation and the release source guard passed. Each of the four updated WebSocket installs passed a loopback message test. No test attempted a non-loopback connection. Electron and native installer builds, Android packaging, live pairing and hosted deployment were not run.

## Work at 5 November 2026

Source baseline: [main at f9dd53a3](https://github.com/Sajeevanveeriah/DuoDesk/commit/f9dd53a3cac439110ddb6da2f0738ec6457d29d0). Use the linked revision to distinguish these changes from later work.

- Fix Android permission and API compatibility errors with release lint enabled ([f9dd53a3](https://github.com/Sajeevanveeriah/DuoDesk/commit/f9dd53a3cac439110ddb6da2f0738ec6457d29d0), 01 Nov 2026).
- Allow independent desktop validation builds while retaining release APK bundling ([4a68a054](https://github.com/Sajeevanveeriah/DuoDesk/commit/4a68a054b516e9caf17ef3da84ffd15dd630f54b), 01 Nov 2026).

## Resume here

Start with the packaging and signing gaps in TASKS.md. A successful build is only one step towards installation and a two-device interaction test. The upstream root README has a recorded policy restriction on release-documentation edits.

GitHub showed no open pull requests or issues at this revision. Check the [work queue](https://github.com/Sajeevanveeriah/DuoDesk/pulls) and any local changes before choosing a task.

## Files and checks

[README.md](README.md), [TASKS.md](TASKS.md), [docs/compatibility.md](docs/compatibility.md), [website/README.md](website/README.md).

Local commands declared in [package.json](package.json): `npm run test`. Record the command and result against the revision tested.

GitHub returned no check results for this source revision. Runtime verification is unconfirmed in this snapshot.
