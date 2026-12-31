# Technical Guide and Version History

Portuguese variant: [`DEVELOPMENT.pt.md`](DEVELOPMENT.pt.md).

This folder wraps the web app (`www/index.html`) into an installable Android app, with:
- native HTTP (no CORS restrictions) to talk to your Nextcloud (WebDAV);
- its own identity, offline recovery vault, invites and a signed member chain (`native/`);
- in-app updates from a GitHub Release (no store);
- reception of suggestions through a Google Apps Script of yours (`relay/Code.gs`).

Philosophy: each family manages its own data, keys, copies and costs. Only the app's code is central.

## What Is Tested and What Is Not
Tested here (Node): encryption, vault, member chain and roles, invites, signed copies against a simulated WebDAV server (`npm test`), and the panel in the browser.
**Not tested:** building the APK, the installer's Java plugin, secure storage and native HTTP on a real Android. The first build may need small adjustments.

## Step by Step (No Android Studio, Everything on GitHub)
1. Create a GitHub repository and upload this folder. For in-app updates, Releases must be public (a public repository, or a public repository only for Releases): the app reads them without an account. Your data never goes there.
2. Edit `www/config.js`: set `repo: "your-user/your-repository"`.
3. Create the signing key (once; keep it safe: without it you cannot update the app):
   `keytool -genkeypair -v -keystore smollspenda.jks -alias smollspenda -keyalg RSA -keysize 4096 -validity 36500`
   Then: `base64 -w0 smollspenda.jks` (Linux/macOS) and copy the result.
4. On GitHub: Settings › Secrets and variables › Actions › New secret, with: `KEYSTORE_B64`, `KEYSTORE_PASS`, `KEY_ALIAS` (`smollspenda`), `KEY_PASS`.
5. Change the `VERSION` file (e.g. `v0.32`) and push to `main`: GitHub builds and publishes by itself (or Actions › Build and Publish APK › Run workflow). No need to create tags by hand.
6. Under Releases you get `smollspenda-<version>.apk` and its `.sha256`. Install the APK on the phone (allow "install unknown apps").
7. For later versions just change `VERSION`: the app notifies and updates from within (like PipePipe). Android only accepts it if the APK is signed with the same key.

Which values are secret: only the four signing secrets (and the keystore itself). Client IDs (`google.id`, `ms.id`, `dropbox.id`), `repo`, `site` and the relay `/exec` URL in `www/config.js` are public by design.

## Suggestions by Email (Free, on Your Google Account)
Follow the instructions at the top of `relay/Code.gs` and put the `/exec` URL in `www/config.js` (`relay`). Your email only exists in that script; it has hourly and daily limits, duplicate detection and a honeypot field.

## Nextcloud
Create a folder (e.g. `SmollSpenda`) and an app password (Settings › Security). In the app: Settings › Data, Copies and Sync.

## 100 % Autonomous Recovery
- When creating the household, the app gives a **recovery key** and a **vault file** (identity + household key, encrypted). Keep them in different places.
- New phone: Settings › Recover with the Vault › file + key. Then "Restore Copy" brings the data from Nextcloud.
- The vault card (`nvVaultUI`) shows the vault that exists: the file is always saved with today's content and the **same** key; a key can be tested (`CN.vault.test`); a new key is a separate choice that asks first. Restoring with a vault keeps its key in use. Test: `t_vault.cjs`.
- If you lose the vault, the admin can replace your key in the chain (what you signed before stays valid).
- If you lose the **household** key and all vaults, the encrypted data cannot be recovered. That is the counterpart of nobody but you being able to read it.

## Roles
Admin, manager, member, junior, read-only. The member chain is signed and chained: any copy or change is checked against the role the author had **at that moment**.
Without a server, these rules are enforced by the app itself (they protect against mistakes and tampered copies, not against someone recompiling the app).

## Sync Status
Done: encrypted, signed copy per user, shared member chain, invites, restore and real-time merge between phones, respecting roles (see v0.21).

## Structure
- `src/` **single source of the interface**: `base.html` (structure and core functions) and `modules/name.js` (one feature per file, English names; the order is in `ORDER`, in `tools/build.py`, and it matters, because a function declared later replaces the earlier one). `empty-data.json` is the data of a new household.
- `tools/build.py` joins everything and generates `www/index.html` (and updates `www/sw.js` and `package.json` with the version). **Never edit `www/index.html` by hand.** It refuses code with syntax errors and, when playwright is available, really opens the app (`tools/boot_check.cjs`) and fails if there are errors at startup. GitHub checks that `www/` matches `src/` and runs the interface tests before building the APK.
- `tools/gen_tutorial.js` generates `docs/TUTORIAL.md` (and the translated tutorials) from the app's Help (run it after touching Help).
- `native/` native modules (encryption, vault, chain, WebDAV, copies, updates), also included by the build and tested in `tests/`.
- `android-src/` Java installer plugin · `scripts/` adjustments after `cap add` · `.github/workflows/` build and publish.

```
python3 tools/build.py        # generates www/ (checks syntax and startup)
npm test                      # tests of the native layer
npm run test:ui               # interface: years, leap years, year change, errors, fuel, performance, tour of all languages and currencies, startup data by country, multilingual keywords, HTML injection (needs playwright)
```
Personal data (Excel history, tax IDs, prototype with your data) stays **outside** the repository: `python3 tools/build.py --pessoal FOLDER --saida file.html` joins a folder of yours (`dados.json`, `seed*.js`) to the prototype.

## Language Convention
English is the default for documentation, code and comments: `docs/X.md` is the main (English) version and `docs/X.pt.md` the Portuguese variant; READMEs and tutorials exist per language (`README.<l>.md`, `docs/TUTORIAL.<l>.md`). The app shows the detected system language when it is supported and English otherwise (see [`I18N.md`](I18N.md)).

## Versions
A single source: the `VERSION` file, in the format `v0.MINOR` or `v0.MINOR.PATCH` (towards `v1.0`). From it come the "Installed version" text, the offline cache name, the prototype title, the `package.json` version, the APK (versionName and versionCode) and the Release tag.
- **Every push to `main` raises the version** (enforced by `.githooks/pre-push`, enable with `git config core.hooksPath .githooks`, and by the *Version Guard* workflow). The APK and its checksum are named `smollspenda-<version>.apk`, and the Release notes list the commits since the previous version.
- **Bump the MINOR** (`v0.31` → `v0.32`): new feature or a visible change of behavior, or any change in the data format or in sync.
- **Bump the PATCH** (`v0.31` → `v0.31.1`): fixes, texts, performance, internal cleanup, build. Nothing new for users and fully compatible.
- Android's `versionCode` is `MAJOR×1,000,000 + MINOR×1,000 + PATCH`, so it always grows. Old `vNN` tags read as `v0.NN`.

## iOS (iPhone/iPad)
**Paused since v0.99.3 (28 Dec 2026):** the workflow is disabled in the public repository and is not part of a release. To resume: `gh workflow enable ios.yml -R ismaelmatoso/smollspenda-app`. Phones and tablets with the iOS app stay on v0.99.3, the last release with an `.ipa`.

The build runs in the **public** repository, where macOS machines are free: `node tools/ios_public.cjs <clone of smollspenda-app> --workflow`, commit, push, then Actions → Build iOS → Run workflow (source of the workflow: `ios-src/build.yml`). It packs the online version (branch `gh-pages`), so publish the version first. It makes `smollspenda-vX.Y.Z.ipa`, **unsigned**: iloader, SideStore or Sideloadly sign it with the person's Apple ID (a free one lasts 7 days; SideStore renews it on the device). With `simulator` it also opens the app in a simulated iPad, checks that the keys survive a restart and leaves a picture. With `publish` it adds the file to the public release. iPadOS/iOS 16 or later.
- `scripts/prepare-ios.mjs` puts our files into Capacitor's template: `ios-src/App.swift` (hides the content in the app switcher), `CapacitorView.swift` (`ScreenGuard` plugin), icon and opening picture (`tools/gen_icons.cjs`), permission texts (`ios-src/permissions.json`, 9 languages, placed by `scripts/ios-strings.mjs`).
- Updates: the app looks for the newest release that has an `.ipa` and hands it to SideStore (`sidestore://install?url=`). Never publish a `.sha256` for the `.ipa`: phones up to v0.97.1 take the first `.sha256` of a release as the one of the APK.

## Online Version (PWA)
`www/` is a static site (manifest + service worker). Host it on GitHub Pages, Cloudflare Pages or your own server, **always over HTTPS** (browser cryptography requires it). To store copies on Nextcloud from the browser, the Nextcloud server must allow CORS for the app's address; on Android/iOS this is not needed.

## v0.21: What Changed
- **Real-time merge (Phase 2):** each member publishes an encrypted, signed operation log (`smollspenda-<house>-<member>.ops` plus segments `-<n>.opd` holding only what is new, see SYNC_MODEL.md); everyone merges it respecting roles (`native/merge-ops.js`, tests in `tests/t_m2.mjs`). Without network, it saves locally and sends later.
- **Durable local copy:** localStorage + IndexedDB mirror + persistent-storage request; if the browser clears localStorage, it recovers from the mirror.
- **Destinations:** Nextcloud/WebDAV (shared), Google Drive and OneDrive (the account's private folder, OAuth PKCE; they need `google.id` / `ms.id` in `www/config.js`).
- Optional **authenticator (TOTP)** for admin actions.
- **No GitHub for users:** only whoever distributes needs GitHub (or other hosting); the family installs a file or opens an address.
- **Online version:** `.github/workflows/pages.yml` publishes `www/` to GitHub Pages.

## v0.22: Pyramid, History and Mutual Recovery
- **Pyramid visibility:** each operation is encrypted with a key of the author's level (or of the entry's owner, if lower). Lists and pantry: everyone. Settings and structure (people, accounts, budgets): adults (member+). Entries and corrections: only who made them and roles above. The admin can choose "shared finances".
- **Level keys** (`native/keyring.js`): random, delivered to each member by ECDH P-256 + HKDF with their identity key; they rotate by themselves when someone is demoted or removed.
- **History** of the last 7–90 days with author; each person only sees what their level allows. Older operations are **compacted** (same result, smaller log).
- **Mutual recovery:** each phone keeps an encrypted copy of everything (every member's files, vaults, keys). With any member's "family recovery pack" and your recovery key, you recover everything, offline. The vault is re-exported and published automatically.
- **Several devices per member** (two phones, a tablet): restored with the vault they share one identity and one log (`<house>-<user>.ops`). Before writing it, each device joins what the others wrote, by operation id, at the start of the cycle and again inside the conditional write (so a write in between is never overwritten); if part of it cannot be read yet (missing level keys) or the file is unreadable, that device does not rewrite it. Test: `tests/t_devices.mjs`.
- **Unique identifiers** per member (time × 1000 + position in the chain): two people never create the same number.
- **Duplicates between members** detected (same amount, ±1 day, similar name) with a "delete one / they are different" choice; simultaneous edits with a choice.
- **Protection of admin actions:** authenticator, PIN, or both, with backup codes.
- **Personal data outside the code:** the app (www) no longer carries the Excel history or tax IDs; they come from the prototype's backup (import) and then sync as encrypted data.
- **Security/energy:** Content-Security-Policy; the old per-user copy (encrypted only with the household key) was turned off; the chain is only re-verified when it changes.
- Private repository: in-app updates need public Releases (see the guide). Pages and iOS stayed manual.

## v0.23: Lists Between Households, Lock, Alerts, Physical Cash
- **Tighter pyramid history:** whoever is below a member does not see what they did (neither the verb, nor the object, nor the amount), only an **action code** (`A-XXXX`) with the author. Enforced in the engine (`native/merge-ops.js`), not just on screen.
- **Sharing a list with another household** (grandparents, friends…): only the list passes, with its own random key that travels in the invite (`smollspenda-invite.…`). Two ways: encrypted text/file (`smollspenda-list.…`, by WhatsApp or email, no server) or, optionally, a shared Nextcloud folder that syncs by itself. Per-item merge (last change wins; deleting propagates through a removal mark).
- **App lock:** biometrics (fingerprint/face, or the phone's own PIN or pattern: `DeviceUnlockPlugin.java`) and/or PIN. It belongs to this phone: outside copies and sync, and reset when restoring. A UI lock; it does not encrypt data at rest.
- **Alerts with the app closed:** local notifications (`@capacitor/local-notifications`) for contracts, warranties, vehicles and expiry dates; generic text by default (locked screen). No server; new items from other members only arrive with the app open.
- **Physical cash and real balance:** where the cash is (wallets, envelopes, piggy banks, USD with its own rate). Real balance = bank + cash + receivable this month, compared with the waterline.
- **People:** the "Me/Spouse" markers are adopted by the member who joins (no duplicates).
- **Build without tags:** changing `VERSION` on the `main` branch builds the APK and (with the 4 secrets) publishes the Release.
- `tests/receipts/`: real test receipts (R01–R04) with the reference truth (`expected.json`).

## v0.26: Reset and Delete Data
- **Reset and Delete Data** (Settings): by section. From the phone (all roles): Appearance, Lock and Alerts, AI. From the household (manager and admin): Lists, Pantry, Spending, Accounts and Credits, Plans and Agenda, Vehicles and Contracts. Admin only: People, Delete Everything on This Phone and **Delete the Household for Everyone**.
- **Safeguards:** confirmation box, a word to type (DELETE, or the household name in the purge), authenticator/PIN if active, biometrics if the lock uses it. Each warning says what does not come back and where it may still exist. Household sections have "Undo" for 10 minutes (memory only).
- **Roles:** the UI hides what is not allowed and the functions refuse even if called directly; in a synced household the merge engine still refuses to delete what the role does not allow.
- **Remote purge** (`CN.m2.purge`): only the admin (verified in the member chain) deletes records, vaults, keys and the member list from the destination, and leaves a signed mark (`smollspenda-<house>.purged`). The other phones recognize the mark (an admin's signature), stop syncing and choose to delete or keep the local copy.
- **Identifiers:** entries, lists, items and people use unique, increasing numbers, never reused; categories are archived, not deleted. Tags are free text with no rename/delete, so there are no "slots" to reuse.

## v0.27: Coded Tags, Forced Purge, Copies and Recovery
- **Tags:** entries store a short code (`g1`…`g19` built-in; `n1a`, `n2a`… created by people, with the member's letter). Codes are never reused: deleting archives. The `S.tgr` registry syncs (same names on every phone). Settings → Tags: rename, create and delete (manager and admin). Old data migrates by itself.
- **Two-level purge:** Normal (each member decides) and Forced (each phone deletes by itself, without notice, on sync; signed mark with `f`). Shared lists the household created receive a notice sealed with the list's key (`gone`); the destination household stops syncing or removes the list.
- **Independent sections:** Savings Plans, Meals, Diet Plans and Agenda, Custom Tags, besides the earlier ones. Local and household separate on screen.
- **Copies and Recovery:** backups, automatic copies, export and recovery pack in one group.
- **Help and tutorial:** new questions with diagrams; `docs/TUTORIAL.md` is generated from Help (`gen_tut.js`) in each version.
- Fixed: `tests/t_cloud.mjs` used an absolute path and failed on GitHub Actions.

## v0.28: General Agenda, Gift Cards and Calendars
- **General Agenda** (Plans → Agenda): calendar by month and by year (« ‹ › », month and year pickers, Today), filters by type with colors and icons, and the list of the chosen day only. Types: meals, contracts, warranties, vehicles, credits, balances and gift cards, fixed bills and reminders.
- **Space saving:** only planned meals and reminders are stored. Contracts, warranties, vehicles, credits, balances and fixed bills are computed on the spot from existing data. Meals: readable id `YYMMDD`+meal+member letter (e.g. `261121aa`); the people list is no longer copied per meal (it comes from the plan, or from everyone). Reminders: `S.lb`, id `YYMMDD`+letter.
- **Gift cards and expiry:** Accounts → Gift Cards and Expiry. They appear in the Agenda and in alerts.
- **Calendars:** single `.ics` export or by type (generic by default; details optional), optional publishing in the household folder (updates on sync, every 6 h). The files are not encrypted. Direct link to Google/Outlook and the Android calendar: to do.

## v0.29: Ask for Review, Clickable Alerts, Essential Items
- On each entry, "More → 🚩 Ask for Review" leaves a note; whoever has access to finances sees it in Review & Alerts and marks it "Resolved".
- The ⚠ at the top opens Review & Alerts directly.
- ★ on shopping-list items creates an alert while they are missing.
- Suggested categories by keyword on receipts (no AI).

## v0.30: Partial Debts, Savings Plans, Cleanup
- Purchases made for someone else: "First Person's Total"; partial payment, "Take on the Rest", surplus in their favor and "Return".
- Savings plans: "Create Plan" from an existing piggy bank (target with no monthly amount) and "Pause"/"Resume" without losing the accumulated amount.
- Must-have items by catalog (nothing stored); ⚠ only appears with alerts the person can see.
- Audit: new entries store only what exists (no empty fields); unused code removed; workflows with actions v5.

## v0.32: Endless Years, Comparisons, Fuel and Errors Never Silent
- Months counted from Jan/26 with no limit of years: the model grows by itself (also at the year change with the app open), pickers grouped by year, dates and labels with the right year (2100 appears with 4 digits), leap years, impossible days fixed (31/02 → 28/02).
- Finance: "12-Month Average" (last 12 months with data), "Year Average", averages of earlier years, "Year vs 12 Months" and "Year vs Previous Year (same months)" with diverging bars per category, and "Monthly Evolution". Tax return by fiscal year; provisions, budgets, bank statement and receipt dates work in any year.
- Fuel: liters and km per fill-up (read from receipts, with or without AI), price per liter, consumption L/100 km, cost per 100 km and monthly forecast.
- Errors: warnings on screen and a log in Help → Logged Errors; values that are not numbers go back to the last accepted one; a screen with an error goes back to Home; a change that prevents the app from opening is undone; damaged data restores the automatic copy (taken only after a good start); wrong types become safe values without changing indices.
- Fixes: export works in the installed app (Documents/SmollSpenda + share); the copy carries the original base history (it used to carry added categories and duplicate them on import; old copies are cleaned on import); editing an entry no longer loses its identity or fields the form does not show (e.g. debt return).

## v0.33: Savings Coach
`src/modules/savings-coach.js`. Everything that does not need AI runs on the phone over the last 12 complete months: categories that rose (against the same period last year when there is data), caps for the biggest flexible expenses, contracts to compare, subscriptions and duplicates, cheapest fuel station, pantry waste, food goal and protein swaps (cost per 100 g of protein from receipts). Each category is essential, flexible or protected (only exceptions are stored). "I'll Apply It" stores the average and measures the real saving in the following months.
AI is optional: off by default, it requires the household policy (Settings → AI), the `ia` and `fin` permissions and an account on the device. What will be sent is shown, there are 3 levels of strictness (the maximum only in AI+) and the AI may ask for more data.
Receipts now store, per protein source, the spend and (if the line has weight) euros and grams: `pq`. Tests: `tests/ui_smoke.cjs` (66 checks).

## v0.34: Destination Hierarchy, Offline Mode, Migrations and Wizard
* **Multiple destinations** (`native/multi.js`, `src/modules/sync.js`): order chosen by the user; it writes to all, reads the most recent copy (by `ts` in the records), repairs missing or late copies; time limit per call; a failing destination stays pending (`S.nv.ds`) and retries at 2, 4, 8… min up to the chosen ceiling; `M2.run` gained `env.force` to resend everything to a destination that came back.
* **Alerts**: more than 1 h with data waiting to be sent → "Not synced since…" on the main screen; destination unreachable for more than 24 h → alert; no destination answers → warning.
* **Offline mode** (`offline-mode.js`): filtered global `fetch`; temporary or permanent; version policy (nothing / warn / automatic); optional local network; manual update by file (`CN.upd.installFile`); data exchange by file between members.
* **Migrations** (`base.html`: `SCHEMA`, `MIGS`, `schUp`; `upgrade-compat.js`): versioned data, steps in sequence over a copy, safety copy and rollback, newer data stays read-only, backups converted on restore. See [`UPGRADING.md`](UPGRADING.md).
* **First-setup wizard** and basic tutorial (`first-run-wizard.js`).
* CI: the interface job pinned to `ubuntu-24.04` (Playwright 1.52 does not support Ubuntu 26.04).
* New README with images (`tools/shots.cjs`), logo and concepts in `docs/assets/`.

## v0.35: Destinations Chosen From a List
* Each position of the hierarchy is a list of types; on choosing, the form opens with Save and Test. Types: Nextcloud/ownCloud, pCloud, Koofr, Hetzner Storage Box, NAS, own VPS/server (WebDAV), S3-compatible (`native/s3.js`, SigV4 tested with the AWS vectors), Google Drive, OneDrive and Dropbox (`native/cloud.js`, OAuth PKCE).
* Identifiers: `dav`, `google`, `ms`, `dropbox` (= type) and `s1`, `s2`… for the rest (type in `S.nv.dty`, configuration in `smollspenda-dc-<id>` in secure storage).
* HTTPS only (http:// only on the local network). SFTP/SSH is not supported (there is no way to do it in an app without an intermediate server).
* Dropbox needs `dropbox:{id:'…'}` in `www/config.js` (a free registered app), like Google and Microsoft.

## Versions and Names
- A single version in `VERSION` (format `v0.NN`, towards `v1.0`): the APK, the release tag, the "Installed version" text, the offline cache and the prototype title come from there. Old `vNN` versions are read as `v0.NN`.
- The modules in `src/modules/` (English names, order in `tools/build.py`) are parts of the app, not versions.

## v0.36: App Icon per Theme
- **One icon per theme.** Icon ids are theme ids (`clean`, `kawaii-pink`, `kawaii-aqua`, `cyber`, `fantasy`); colors live in `THEMES[id].i` (`[light, dark]` and, optionally, the "s" gradient). The drawing is vector (`icSvg` in `src/modules/app-icons.js`): an "s" and a gold dot `#F4B400`, with the background gradient from light to dark. Base: `clean` (cyan-blue → royal blue).
- **Choice.** `AP.l` = `'a'` (follows the theme) or a theme id. In Settings → Appearance: "Change the Icon with the Theme" checkbox, "Icon" list (mix and match) and a preview of the app and of the home screen. An invalid value goes back to the base icon.
- **Light and dark version.** Each icon has the light colors in `THEMES[id].i` and the dark ones in `THEMES[id].ie`; `AP.v` = `'a'` (automatic: light → light; dark and OLED → dark), `'c'` or `'e'`. On Android there are 10 aliases (`IconClean`, `IconCleanDark`…). Brand assets (SVG/PNG, light and dark) generated by `tools/gen_brand.py` in `docs/assets/brand/`.
- **Where it shows.** App header, browser tab (SVG favicon) and, on Android, the home-screen icon.
- **Android.** `IconSwitchPlugin.java` enables one `activity-alias` per icon (and disables the others, `DONT_KILL_APP`); `scripts/icons-manifest.mjs` (tested in `tests/t_icons.mjs`) adds the aliases to the manifest and `tools/gen_icons.cjs` generates the PNGs (`android-src/res`, adaptive icons included). If the switch fails, the error is logged and the app warns; the state is only saved when Android confirms.
- **Limits.** iPhone and installed PWA: the home-screen icon is fixed (the base one); it changes only inside the app and in the tab. Regenerate icons: `python3 tools/build.py && node tools/gen_icons.cjs`.

## v0.36: SmollSpenda Name
* The visible name of the app became SmollSpenda (`APP` in `src/base.html`, title, wizard, biometrics, notifications, `Documents/SmollSpenda/` folder, `capacitor.config.json`, manifest, APK `smollspenda.apk`). "Casa" (Portuguese for "home") remains the name of the **family/household** inside the app (Household People, Delete the Household…).
* **Internal rename (done before there were installs):** the working name `casa` became `smollspenda` in data keys (`casa4` → `smollspenda4`, `casa-*` → `smollspenda-*`), file names, the Android identifier (`app.smollspenda.family`), the OAuth scheme (`app.smollspenda.family://oauth`), the invite prefix (`SMOLL1`) and the backup marker (`app:'smollspenda'`). On startup the app moves old `casa…` browser keys to the new names; restoring an old backup converts them and files with `"app":"casa"` still import. The internal household constant is now `HOUSE`; the backup now carries it as `house:{id,n}`.
* **Data schemas 11 and 12 (English everywhere):** `mig11` and `mig12` in `src/base.html` (between the `MIG-BEGIN` / `MIG-END` markers, the only place where legacy Portuguese names are kept on purpose) convert older data on load, import and restore, field by field, never touching text typed by people. Examples: `st.modo`→`st.mode`, `alvo`→`target`, `tipo`→`type`, `conta`→`account`; roles `gestor/membro/leitura/listas`→`manager/member/viewer/lists`; statuses (`ativo`→`active`, `planeado`→`planned`, `livre`→`free`…); credit, vehicle, pantry-move and share types (`loja`→`store`, `carro`→`car`, `compra`→`purchase`, `visita`→`visit`…); alert and permission codes (`dispensa`→`pantry`, `saldos`→`balances`…); top-level collections `cred, ctr, orc, pes, prv, vei, gar, cx` → `credits, contracts, budgets, people, provisions, vehicles, warranties, cash`. Data saved before the schema number existed counts as schema 10. The signed ledger is never rewritten: `native/ledger.js` reads the old role names (`LEGR`) while verifying and the merge engine still accepts the old op type `aprovar`.
* **Statement check:** `statement-check.js` compares (`scRun`, pure logic: the effects of the points always add up to the difference); `reconciliation.js` shows it (`bkEnts`: what the bank should show, with instalments and card bills as spans; `bkRun`, `bkCard`, `bkAct`). Changes go through the entry form (`bkForm`), so its checks apply. Entries from up to 15 days before the statement can match a purchase charged late, unless their day is already in a checked period (`done`). Several exports of the same account can be loaded (`bkRead` per file, `scMerge` keeps one copy of each repeated movement and reports days in no file). The files are never stored; `bki`, `bkl`, `bkw`, `bkc` keep the decisions. Tests: `t_statement_check.mjs`, `t_statement_ui.cjs`.
* **Pantry expiry:** `xpLot`, `xpA`, `xpPut` in `base.html`; an estimate is worked out when shown, never stored (`S.xa`). Test: `t_expiry.cjs`.
* **PDF statements:** `statement-pdf.js` (`pdRows`: best chain of balances through the lines, no reader per bank; `bkPdf`: words from pdf.js). Test: `t_statement_pdf.mjs` (also takes a real file). Strict lines first (`pdStrict`), then other layouts (`pdLoose`: dates in words or without a year, one date above a group, amounts on another line, debit and credit columns). The file type comes from its first bytes (`isPdf`). A file that is not understood offers a sample without data (`pdMask`: letters become a, digits 9).
* **Transfers and refunds:** `forms.js` shows a transfer as two sides (`fmSides`, `fmSide`) with one list of places (`fmPlaces`). Stored as before: `W` between bank and cash (`cl`, `cl2`), `T` with a piggy bank (`c`, `c2`); a `T` with `cl` has cash on the other side instead of the bank. A refund that settles a debt is stored as `R` with `dv` and shown as a refund (`tyOf`); `dvHint` finds the ones recorded without a person (`nd`: said not to be the payment).
* **Joining people:** `people-merge.js` (`pplJoin`: the record that stays keeps the other phone in `ud` and answers for the other number, `wa`; `nd`: said to be different people). Test: `t_people_merge.cjs`.
* **Cash places:** `cxDef` (default: first in the household currency), `cxMv`/`cxEst` (estimate since the last count), `payIn(x)` (income received in cash), `fmIn` (the one choice of where income was received), `fmCn` (asks if the money was in the count of that day), `bke` (what of an entry the bank sees). In Entries, `mvPay(x)` gives how much of an entry went through each method (filter `pyf`, total `mvPaySum`) and `cashTag` marks cash with its place. Test: `t_cash_in.cjs`.
* **Data schema 13 (fixed numbers):** `ctFix` and `mig13` in `src/base.html`. `acct(k)` finds an account by its number, `acctUse()` lists the piggy banks a person can use now; never index `S.ct` by position. The screen is in `src/modules/piggy-banks.js`.
* **Backup and exchange files:** keys are now `house`, `exported`, `data` (backup) and `files`, `from`, `when` (offline exchange). Files with the old Portuguese keys (`casa`, `exportado`, `dados`, `ficheiros`) and the old markers (`app:"casa"`, `smollspenda-troca`) are still accepted. Browser keys `smollspenda-aparencia`/`-erros` moved to `smollspenda-appearance`/`-errors` on start-up; old theme ids (`fantasia`, `kawaii-rosa`, `kawaii-agua`) and modes (`claro`, `escuro`) are converted too.
* **Short names that are still abbreviations (documented, not Portuguese words):** `ag` agenda, `ct` accounts, `dt` diets, `dz` tithe, `pl` plans, `mp` meal plan, `sd` health thresholds, `tr` trash policy, `bk` backup settings, `nv` vault, `rec` recurring, `mem` members, plus the one-letter fields of entries (`m` month, `d` day, `n` name, `y` kind, `a` amount, `r` category). The AI prompt text and the receipt-reading dictionaries are content, not code, and stay per language.
* Renaming the repository on GitHub (Settings → General → Repository name) keeps history, Releases and secrets and redirects the old address; then change `repo` in `www/config.js`.

## v0.36: Languages, Currency and Data by Country
- 9 languages (pt, en, es, fr, de, it, uk, ru, nl) and currencies (€ $ £ ¥ ₴ ₽); dictionaries by key, `TR`/`TRN`, detection in the wizard. See [`I18N.md`](I18N.md).
- Startup data of the language's country: stores, pantry with local packaging, sample list and recipes by country; receipt chains per country.
- Keywords for categories, essentials and proteins, and local receipt reading, in all languages (`$ £ ¥ ₴ ₽` amounts and `1,234.56`).
- Audit: no secrets in the repository, no `eval`, CSP, cleartext HTTP off on Android, `allowBackup` off; injection test (`tests/t_xss.cjs`); accessibility labels on back, alerts and months.

## v0.49: Regions, Data Safety, Hooks
- **Regions:** 20 (the 9 language countries + UK, Brazil, Angola, Canada, Australia, Switzerland, Austria, Belgium, Mexico, Argentina, Paraguay; 21 chains of receipts added in v0.50; currencies A$, CHF, MX$, AR$ and ₲ (no decimals)). `RGNL` list, `RGNM` language → default region, `RGST` store cards, `RGNC` suggested currency, `PAISN`/`CUIS`/`AIL()` country, cuisine and answer language for the AI prompts (all prompts are written in English), `RCP` recipes (7th field = region; append only, the index is stored), `CHS` receipt chains (hints in English). Tests: `t_region.cjs`, `t_kw.cjs`.
- **Data safety** (`src/modules/data-safety.js`): daily verified copy outside the app (`Documents/SmollSpenda/auto`, 7 rotating files), status card and alert. Together with local snapshots, pre-migration copies, merge-only sync and "Undo Last Merge" this is the answer to "what is lost if the phone is lost today". Test: `t_data_safety.cjs`.
- **Sync reads:** conditional reads (`ETag` / `If-None-Match`) in `dav.js`, `s3.js`, `cloud.js`, `merge-ops.js` and adaptive polling (`N2.idle`: x1, x2, x4, x6 while nothing changes). Test: `t_condread.mjs`.
- **One sync module:** `sync.js` now holds everything that was split with `sync-hierarchy.js`. `nvD`, `nv2Load`, `nv2Return`, `CNdirty`, `nvNewVault` have one definition each.
- **Hook registries** (`src/base.html`, next to `ALH`): `ALH` alerts, `RH.pre/post` render, `SYU.pre/post` sync screen, `APU.pre/post` appearance screen, `SYH.pre/post` around a sync cycle (a `pre` function returning true cancels the cycle), `CDH` after each local edit, `PKH` before a recovery pack is applied, `SVH {pre,post}` around saving an entry, `EDH` after opening an entry, `ATH` after the theme is applied, `ATH` after the theme is applied, `BKH` back-button handlers (return true to consume), `REVU.pre` extra blocks of the review screen, `TPH {pre,post}` around receipt text parsing. Failures inside a hook are logged, never silent. A module registers with `X.push(fn)`; it never reassigns a function of another module. The order of `ORDER` in `tools/build.py` only decides the order inside a registry.
- **Title case in every language:** `tools/audit_case.cjs` renders the screens in the 9 languages and lists buttons, labels, headings and options with a word that is not capitalised (articles, prepositions and elisions are exempt); `tools/fix_case.py` and `tools/fix_case_refs.py` apply the rule to the dictionaries and to the help texts that quote a label. Test: `t_case.cjs`.
- **Checks:** `tests/t_unused.cjs` (TypeScript `noUnusedLocals` over the bundle) and `tools/coverage_all.cjs` (V8 coverage of the whole UI suite through `tools/cov_preload.cjs`; floor in `tools/coverage.floor`, now 56 %).

## v0.50: Restore Flow, More Regions, Settings Groups
- **Restore from file** (`src/modules/section-backup.js`): one entry point (`sbPick`, also behind "Restore Backup"), one checklist. `SBD` = sections, `SBL` = device-only keys never read (same list as `native/merge-ops.js`, checked by `t_sync_keys.cjs`), `SBN` = permission material never restored (members, visibility, share links, approvals, setup flags), `SBPROT` = person fields kept from the local copy (role, visibility, app access). The role needed to restore a section is the role needed to delete it (`RSD` levels). "Everything" is administrator-only; the member filter adds entries of the chosen members (no deletions, dedupe by `uid` or signature). Another house or a synced household needs the confirmation box (`sbSynced()` can be replaced in tests). Test: `t_restore.cjs`.
- **Regions:** Australia, Switzerland, Austria, Belgium, Mexico, Argentina, Paraguay (42 recipes, 3 new ingredients: tortilla, cassava, cornmeal).
- **Tithe/church preset:** the categories Missions and Tithes & Offerings are offered in the category picker only while Tithe is shown (`CHRC` in `base.html`).
- **Settings:** a new group "Sync and Devices" (split from Data and Backups) and a row of jump buttons at the top.
- **Upgrade check:** `node tools/upgrade_check.cjs <old www/index.html>` creates data in an older build, opens the same browser profile with the current build and restores the old backup in a clean install.
- Removed: the `--single` build (one HTML file with a permissive CSP).

## v0.51: Invitations Without Keys, Phone Replacement, Reminder Alerts, Tablets
- **Build fixed:** no APK had been produced since v0.48 (a second `npm i --no-save` removed TypeScript before the UI tests). One install step now; `tools/req_ts.cjs` finds TypeScript in any install and fails with the fix. Releases are marked pre-release below v1.0; the updater reads the release list (pre-releases count below v1.0, only stable ones from v1.0).
- **Invitations v2** (`native/backup.js`): no household key, folder access or member list in the code; 48 h, one person, request proof over key, name and "replaces" flag; 60-bit safety code; welcome code wrapped for the new phone. **`swap`** in the ledger replaces a member's phone. Independent review with proof-of-concept scripts; the fixes are covered by `tests/t_invite.mjs`, `tests/t_swap_safety.mjs` and `tests/t_invite_ui.cjs` (see `docs/SECURITY.md`).
- **Sync safety:** logs signed by a replaced key are only accepted if they match the hash recorded at the replacement; a phone never publishes its own log while it cannot read it in full; edits to a member whose log was skipped are not discarded; existing level keys reach new members in the same pass; a previous-epoch ledger file that does not lead to our chain is never overwritten.
- **Reminders on Home:** "Alert on Home" (on the day, 1, 2, 3, 7, 14 or 30 days before) with the same hide and per-person rules as the other alerts; phone notifications use the same lead.
- **Tablets:** from 700 px wide, one centred column (≤ 980 px), tiles in as many columns as fit, bigger bottom bar (`tests/t_tablet.cjs`).
- **Workflow:** `docs/roadmap.json` → checklist and backlog (`tools/roadmap.cjs`, `--brief`, `--check`); `tools/i18n_add.py`; `docs/WORKFLOW.md`; online version: `docs/ONLINE.md`. `tests/t_overrides.cjs` also fails on a function declared twice (it found `alGo` declared in two modules).
- Ledger role names (manager, member, read-only) were shown untranslated on the members screen; fixed in every language.

## v0.83: One Function, One Place (Settings)
- **Merge engine** (`MRG`, `stMerge` in `src/base.html`): panels listed together are shown as one panel under one title; each member keeps all its controls under a `.sub` heading. With `{pick:'<key>'}` the panel is a chooser: big buttons, only the chosen member below (`STPK`), and a member in the middle of something (a chosen file, `#sbp`) opens by itself. Members are matched by title key or `@producer`; a missing one is left out.
- **Link a Device** (`lnkUI` in `identity-vault-updates.js`): one panel, same name and place on both devices. Without a household it shows the code (Other Ways: invitation code, create, recover, computer); with one, administrators and managers get the camera, then three choices (`nvApprovePick`: my other device, a person with a role, a replaced phone). `stGo(group)` opens Settings at a group and its first panel. The old "Invite to the App" in People made a code nothing read: removed.
- **Copies and Recovery:** one group (was This Phone and Recovery + Data and Backups). "Is Your Data Protected?" holds the status, Make Copy Now (file **and** destinations, `dsfNow`), the checklist and the vault; "Restore a Copy" is a chooser (automatic copies, a copy file, vault, another member's copy). "Backup to Destinations" and its restore button (which only showed a message) are gone.
- **Delete Data:** a chooser (this phone / the household / danger zone); `rsCopyFirst` keeps a copy (`snapPut`, plus the Documents file on Android) before anything is deleted.
- Help texts that named a Settings path were rewritten from the labels themselves (no path names a panel that no longer exists). Tests: `tests/t_settings_merge.cjs`, `tests/t_settings.cjs`.

## v0.84: Linked Devices, Polished
- **Link to a Computer** (`web-link.js`): messages that arrive after the session ended are dropped (`wlPhoneMsg`/`wlWebMsg` guard: the "reading 'send' of null" error when the app came back from the background). The computer reloads its frame only when the phone sends a different categories base; ordinary echoes carry none and update the data in place (the frame kept reloading by itself). The phone sends its look (`AP`) and language; the frame shows them and keeps changes in memory (`apPut`, `setLang` and the boot script read `WLH.ap` / `WLH.lang`).
- **Lock while linked:** `lkWL()` pauses the background and idle lock for the whole session; `wlPhoneEnd` locks the app when the session ends, on either side, for any reason. The phone's linked screen says so, dims after a minute without a touch (`#wlx.dim`) and asks the wake lock again when it comes back on screen. Back on screen the phone gets a grace period (queued messages arrive first); if the link dropped while it was off screen, the end message says why (`wl.ph-ended-bg`). The computer warns after 20 s without an answer and waits up to 2 min (`WLT.warn`, `WLT.webLost`).
- **QR in several parts** (`qr-join.js`, `native/qrlink.js`): 360 bytes per part with error correction L (smaller codes, easier for a phone camera), about one part per second (`QRMS`), tap the code to pause, ‹ › to step; the reader scans at up to 1024 px and names the missing parts (`reader().add` returns `miss`). Test: `tests/t_qr_frames.cjs`.
- **Another Device of Mine:** recorded in the member list under the approver's name (`nvMyN`); the confirmation says "another device of yours (name)". The welcome carries `pf` (language, look, Simple Mode, currency, region and the lock settings, never the lock itself): the new device applies them (`nvPrefsSet`), restarts once if the language or currency changed (after the first sync, `nvPrefsReload`), and Home offers the same lock with one tap (`jlkCard`). Every joined device skips the First Steps. A new device's name field starts empty when it only holds the default "Me", and a name is asked before the code is shown (`nmDef`).

## v0.84.1: Reopen After an Update

Android closes an app while it replaces itself, so after an in-app update the user had to find and open it again. `ApkInstallerPlugin` now leaves a time mark (`RelaunchReceiver.mark`) just before the installer starts; `RelaunchReceiver` (declared for `MY_PACKAGE_REPLACED` by `scripts/prepare-android.mjs`) acts only when that mark is under 15 minutes old, so a sideload from elsewhere never triggers it. It tries to start the app and always posts a "tap to open" notification, because Android 10+ may refuse an activity started from the background; `MainActivity.onStart` removes the notification. Nothing can be forced further: without the notification permission the installer's own Open button remains.

## v0.84.2: Back to the System Result Screen

`USER_ACTION_NOT_REQUIRED` (v0.82.6) also removed the installer's "Done / Open" screen, and a failed session fell back to an intent that file managers could answer. The session is now plain (user action required, like Telegram or PipePipe) and the fallback intent is aimed at the phone's own system installer (`setPackage`), so no "open with" list can appear.

## v0.84.3: Classic System Installer Only

The installer session of v0.82.6 never showed the "Done / Open" screen after a self-update, with or without `USER_ACTION_NOT_REQUIRED`. The session code is removed: the update goes through `ACTION_INSTALL_PACKAGE`, aimed at the phone's system installer (`setPackage`), which shows its own result screen. `RelaunchReceiver` stays as an extra.

**v0.84.4 note:** `setPackage` in v0.84.3 is applied only when exactly one system installer answers the intent. On Xiaomi (HyperOS) and Oppo (ColorOS) several do, and forcing the first one showed nothing after the update; with the intent left alone the phone's own (remembered) choice is used, as before v0.82.6. The new-version notice on Home moved above the eye bar (`alUpd()` before `hmBar()`).

## v0.84.5: Newest Entry First Within a Day

The Movements list sorted by day only, so entries of the same day kept their entry order (oldest first). `mov0` now breaks ties with `movN` (the entry number behind the `a<n>` key, highest first); recurring entries have no entry number and stay after them. Test: `tests/t_mov_order.cjs`.

## v0.85: Shopping Sections, Lists Usability, Join Robustness, Audit Fixes

- **Sections** (`src/modules/list-sections.js`): one set for lists and pantry (`SECB`, 13 base sections in aisle order, Phosphor duotone icons in `SECI`, minified with svgo). Household changes live in `S.lsec` (a key–value object: one synced entry per section, only for what changed: `n` name, `ic` icon, `o` position, `x` created by someone, `h` removed). `lsec` is in `SHARED` (`native/merge-ops.js`), so juniors read it at level 0; the merge engine accepts changes from members up (`kv`). Base sections keep their Portuguese name in `item.c`/`product.cat`; created ones are `"~" + key`. Unknown names (old data, lists shared by another household) show under their own header. `tests/t_lists_sections.cjs`, `tests/t_lsec_sync.mjs`.
- **Lists screen**: headers fold (per phone), counts, bought items last; the add row guesses the section (pantry product, then earlier items by name, containment or first word) and the chip opens a sheet of sections; tapping an item opens its sheet (name, quantity, section, pantry); ✕ and “Clear Bought” have Undo (12 s); the list menu (⋯) holds rename, kind and delete; the last list opens again (`smollspenda-lid`); sharing opens under its button; Back closes the sheet first (`lsBack`). Text inside `[data-tc="0"]` is never title-cased (user data in buttons).
- **Join robustness**: `native/store.js` reports a missing plugin method as "not implemented" (never as a failed read); unreadable keys give Try Again / Rejoin (`nvKerrUI`, deletes only entries that fail to read); a Home alert while keys are unreadable or the household keys have not arrived; the diagnostic report shows my role and sync warnings without names; a new person's phone gets the lock offer.
- **Audit 2026-12-17**: `tools/attrs.py` escapes every `${..}` inside a double-quoted attribute at build time (S1); currency/region whitelist for inherited settings (S2); codes from `crypto.getRandomValues` (S3); Actions pinned by SHA (S4); SECURITY docs (S5).

## v0.85.1: A New Person Gets Everything on the First Try

- **Role buttons** (`nvRoleBtns`): in the in-person approval each role is one button saying what that person will see, worded for the household's "Who Sees the Finances" choice; the tip says Administrator gives everything like your own phone. The pasted-request path keeps its list with the same descriptions.
- **Keys right away**: approving a person or changing a role syncs this phone at once (`N2.leave`, past the pause between syncs), since that sync wraps the level keys for them (`CN.kr.maintain`).
- **Waiting phone**: `CN.m2.run` returns `nokeys` (a member holding no level key at all) and warns `no.wait-keys`; the phone retries every 20 s for 10 minutes and Home shows the notice.
- **Shared finances cover the past**: the merge remembers the visibility each device sealed its log with (`M.vis`); when "Who Sees the Finances" changes, the device drops the cached tiers of its operations and rewrites its base once (`why: visibility`). `tests/t_vis_share.mjs`.

## v0.86: Finances, Plans, Savings and Product Restyle; Not Financial Advice; Meal and Shopping-Day Alerts

- **Tiles** (`src/modules/tiles.js`): `tile(name)` draws a Phosphor duotone icon (MIT) in the list-section tile (`.sci`); `UIC` holds the extra icons, `SECI` the section ones. Empty in text-only icon mode, so every caller keeps a text fallback.
- **Finances, bars view**: rubrics grouped under their group (icon from `GIC`, group total), groups and rubrics by value (`finGrp`). The pie view is unchanged.
- **Plans**: icon tiles on the tabs (`PLI`); the meal plan card showed progress and the plan’s week (replaced in v0.94.0 by the next meals); the diet card shows adherence as a bar.
- **Savings & Assessments**: Budget Health (`HEALTH()`, unchanged formula) on top as a 0-100 ring with its five factors (`hlTop`); suggestions with icon tiles (`COT`, contract dates get the calendar).
- **Pantry product**: one action bar (Use, Waste, Count, Add: `pxForm`, `PXM`) with one form, so Count no longer overflows at 390 px; history as a timeline with an icon per move.
- **Title case**: a unit right after a number stays as written (`TCU`: "≈150 g"); the unit select of a product opts out (`data-tc="0"`).
- **Not financial advice**: `faNote()` under Savings & Assessments and Budget Health (Loans), plus the About card; `faWz()` on the web start screen and the first wizard step (terms and privacy links, per language anchor); FAQ entry; the Terms (9 languages, `tools/legal_text*.py`) add that no advisory or fiduciary relationship is created and that acting is the user's decision and risk; READMEs carry one line.
- **Alerts with the app closed** (`ntEvX`): the day's planned meals (on by default when alerts are on, `nm` turns them off) and a Shopping Day per phone (`sd`, weekday) with what is on the shopping lists and below the minimum. One-tap entry points: 🔔 on a meal plan (`ntAskB`) and the shopping list's ⋯ sheet (`ntSdSel`); Android only.
- `tests/t_restyle_086.cjs`.
- **v0.86.1**: the same reminder twice on one day shows once with ×2 (`ntPlan`); `tests/t_qr_ui.cjs` waits for the ledger to settle after the sync that approval now starts.
- **v0.86.2**: meal and diet plans carry a not-medical-or-nutrition-advice note (`faDiet`), FAQ and Terms (9 languages); pantry quantities can be typed in kg, cl and L (`UX`, `uxM`, `uOpts`): stock stays in un/g/ml, so there is no migration. "g" stays the symbol (SI and EU labelling; "gr" is the grain, about 0.065 g).

## v0.87: Managers See the Finances; Units of Measure

- **Pyramid, managers**: nothing is sealed above level 3 any more (`tierOf` caps at 3, or 2 when finances are Shared), so managers read what administrators record; members and below are unchanged. The visibility marker of the merge became `p3`, so a household that sealed at level 4 rewrites its base once on each phone's next sync and the past opens too (`tests/t_vis_p3.mjs` rebuilds the old rule to prove the migration).
- **Units** (`src/modules/units.js`): stock stays in un, g or ml (no migration, the same numbers on every phone). Each device picks Metric, US Customary, UK Imperial or Mixed (`usys`, default from the region; wizard step 1, Settings › Language, the Pantry's "Show in"). `uShow` writes a quantity with the unit that reads best, `fsel`/`qin` offer the system's units when typing, `uTo`/`uFrom` convert edit fields (forms, portion), `conv` accepts any written unit (`uNorm`: gr, lb, fl oz…) for recipes and receipts. Exact legal factors (`UT`); the British fl oz, pint and gallon differ from the American ones.
- Grams are written "gr" (`u.g`), except in English, where "gr" is the grain.
- A product counted by the unit can say what one weighs or holds (`p.w`, only stored when set); recipes in g or ml use it instead of the 100 g guess.
- `tests/t_units.cjs`.
- **v0.87.1**: managers open Settings (`PRESET.manager` gains `cfg`; an untouched old default is upgraded in `nv2Bind`), limited to their own preferences and sync (`SETM`, `syMine`); household-wide and destructive panels (people, rubrics, reset, restoring copies, automatic copies) stay with administrators. Anyone without Settings gets `syMine` at the top of Help, so Sync Now, Try Again and Rejoin are always reachable. `tests/t_manager_cfg.cjs`.
- **v0.87.2**: `syUpd` (version, Check for Update, Update Now, What's New) joins `syMine`, so every person can update the app.

## v0.88: Count by Photo (BETA) and the Reading Notebook

- **Count by Photo** (`src/modules/photo-count.js`, Pantry button, BETA): photos shrunk to 1600 px JPEG in memory (never stored), one AI call per photo as the image task `dispensa` (`IAT`), with the household's products and the learned labels and an instruction to list every object before counting (vision models count small groups well and improve when they enumerate first and choose from a catalogue). Lines are matched by id, learned label (`S.alias['f:'+label]`) or name, merged across photos, reviewed (unsure < 0.7 in yellow, unknown in blue: Create / It Is Another Product / Ignore) and only then applied: Check Stock sets the counted quantity (adjustments), Add Stock adds entries; Undo removes exactly what was added. Nothing outside the review changes.
- **Reading Notebook** (Settings, `nbCard`): the receipt-line and photo-label → product links (`S.alias`) with delete; "Export Skill" writes an Agent Skills `SKILL.md` (front matter `name`/`description`, the method, products, learned lines and labels, category by entry name, category words) through `nvFile`. Learning is by correction, not by training: a different product picked or a product created in the review teaches the label.
- **Receipt Reader** (`tools/artifact/leitor.html`): a Pantry by Photo tab (see `tools/artifact/README.md`), result `k:'pc'` opened by `pcFromReader`, also from Movements › Import; the context file now carries `pd` (products) and `nb` (photo labels), the QR context `pd` when it fits.
- `tests/t_photo_count.cjs`, `tests/t_reader_pantry.cjs`.
- **Sync self-healing** (`native/merge-ops.js`): the visibility rewrite also runs when any of my operations is still sealed above the cap (3 in the pyramid, 2 when shared), whatever the `M.vis` marker says, so an administrator log stuck at level 4 opens to managers on its next sync. The sync event logs `hidden N` and a manager sees how many changes are still closed and what to do (`sy.hidden-mgr`). `tests/t_vis_p3.mjs` covers the stuck case.

## v0.88.1: Member Names, Who Still Holds Closed Changes, Alerts That Open What They Are About

- **Member names** (`S.mnm`, household-wide, level 0): the chain keeps the name given at joining (`m.n0`); `mnBind` turns `m.n` of the verified ledger into a getter that prefers `S.mnm[uid]`, so every screen shows the new name. ✎ next to a member in Settings › Sync (an administrator anyone, everyone themselves); the merge engine refuses `mnm.<uid>` from anyone else. A device joined as "another device of mine" before v0.84 kept a default name such as "Yo": rename it here.
- **Who holds closed changes**: `CN.m2.run` returns `hb` (members whose log still has operations this device cannot open); the manager notice names them.
- `tests/t_member_names.cjs`.
- **Every alert opens what it is about** (`alOpen`): the whole row is a button. An alert may carry `op` (its own way there: `rqOpen` for one review request, `alItem` opens the list with the item's section unfolded, `alProd` the pantry product, `alCards`, the debts card `#dvh`, the copies card `#dsfh`), or `go`/`pt`/`ct`/`ag`/`hi`; otherwise `ALGO` gives the screen (and plans or contracts tab) of its kind, and sync alerts go to Settings › Sync (or Help for those without Settings). `alHi` scrolls to the element, opens any `<details>` around it and marks it (`.alhi`) for 2.5 s, again after a redraw. Anchors: `data-ah="it<id>"` (list items), `"pr<id>"` (pantry), `"pl<id>"` (savings plans), `#hlc` (budget health), `#rqh`, `#dvh`, `#dsfh`. `tests/t_alert_open.cjs`.
- **v0.88.2**: the v0.88.1 build stopped in CI: the page source held `<img src="${x.u}">` (Count by Photo previews) and a browser fetched it literally on first load. Previews now get their address after drawing (`img[data-pu]`), and `tests/t_pages.cjs` refuses any `src="${` in the page source.

## v0.88.3: Pantry Lines, Offline Receipt Names, Single-Flight Sync

- **Pantry lines** (`src/modules/pantry-lines.js`): ✕ on each Activity line deletes it as if never logged: a manual entry (`S.pin`), the pantry part of a purchase (`pt` of its movement, through `ptSet`: `S.adds` or `S.ov`; the money stays) or a use/loss/count (`S.pmv`). "Merge into" (`pdMergeCore`) moves entries, purchases, uses and learned names to another product of the same unit; the Repeated Products card (`pdDups`, key `nmK`: name without accents, singular) joins a whole group into the product with most lines; "Delete Product" takes its lines too. One Undo (`PDU`, 15 min) restores pin, pmv, prod, alias and the touched `pt` lists.
- **New products from a receipt**: one per name (`nmK`), within the receipt and against the pantry, so four lines of the same new item no longer make four products.
- **Offline receipt names** (`rcInterp` in `src/modules/receipts.js`): abbreviations (`RCAB`), chain and packaging words dropped (`RCDROP`), size and multipacks to `qb`/`ub`, weighed items from "0,845 kg x" (`pv`), lines never for the pantry (`RCNOT`: bags, deposits, discounts, services, fuel…). On grocery receipts an unknown item becomes a proposed new product with the clean name; learned names (`S.alias`) still win.
- **Single-flight sync**: `nv2Sync` claims `N2.busy` before its first await; two triggers in the same instant ran twice and locked each other (WebDAV 423).
- `tests/t_pantry_lines.cjs`.

## v0.89: Managers With Almost Everything, Administrators Told, Relay

- **Manager rights** (`src/modules/merge-engine.js`): `delOk` lets a manager delete anything (no more approval); `ddBlocked` no longer sends an approval request. Guards refuse, from anyone but an administrator, `vis`, another person's `p`/`ver`/`app` (a person's own entry may change them: the app mirrors the member chain there) and renaming an administrator (`mnm`). Settings: managers see every section (`dad`), with `syUI` instead of `syMine`; inside, role, areas and app use, "Who Sees the Finances", deleting all people and deleting the household for everyone stay with administrators; the household AI limits, budget health goals, automatic copies, the settings section of "Backup by Section", sharing and wiping this phone open to managers.
- **Roles reach the merge**: `CN.m2.run` called `SYN.merge(all,roles)`, so `roles` arrived as the second list (harmless while every operation carried its role); now `SYN.merge(all,[],roles)`, which the audit, names and conflict "decide" need.
- **Administrators told** (`src/modules/manager-review.js`): `out.audit` (what a manager changed in what an administrator created, with `bf`/`af`), filtered in `CN.m2.run` into `mgr` (history window; list items and pantry stock left out, except deleting a product or a whole list; only on administrators' phones). Kept in `nv2().mgr`; alert type `mgr`, a notification for what is new (`mgn`), the review card `#mgrv` (Settings › Security, `smg`), Undo (`mgUndo1`: fields back where the manager's value is still there; a deleted record re-added as new; kv values restored) and Keep. Reviewed: `S.mga` (records level). A manager's history shows administrators' actions (members still see a code).
- **Relay** (`native/merge-ops.js`): `sealOps` adds `csb` to every part (the author's signature over `cs1|house|author|ts|canon(ops)`, encrypted with the part's key); one base rewrite (`content`) adds it to existing logs. After the merge, each phone looks at the parts of other members' logs it opened: where the level the author's rule now gives (`want`, the author's role when writing) is lower than the part's and someone in between exists, the part goes into `smollspenda-<house>-<member>.rly` (`{v,by,ts,items:[{kid,ph,blob}],sig}`), unless a phone first in id order already relays it (or, for a part without `csb`, an administrator does). Readers take only packets for parts that are closed to them (`ph` = hash of author, key and blob), with a valid `cs` or, without one, from an administrator; relay files are verified with the relayer's current key. `hidden`/`hb` count what stays closed after the relays. Purge and `CN.multi` heal cover `.rly`.
- `tests/t_manager_rights.mjs`, `tests/t_manager_review.cjs`, `tests/t_relay.mjs`; `tests/t_manager_cfg.cjs` and `tests/t_restore.cjs` updated to the new rights.
- **v0.89.1**: the installer is started from the app's activity (`getActivity()`, no `NEW_TASK`), which some Xiaomi and Oppo phones need at the first tap; `CN.upd.install` waits up to 5 s for the page to go hidden (the installer covering it), opens it once more if not, and then says so (`nu.installer-not-shown`). `tests/t_updater.mjs` covers the three cases.

## v0.90: One Main Button, Real Icons Only

- **Button hierarchy rule**: in each card or group, `b on2` (filled, the only one that glows) is the button that finishes the task; everything else is `b`. A choice that stays selected (tab, filter, chart type, AI/Local) is also `on2` but must carry `aria-pressed`: it then keeps its fill without the glow, so it never competes with the finishing action. Alternatives of equal weight (show my code / read theirs, file / paste) may both be `on2`.
- **Receipt Lab**: one button finishes, Save (`labSave()`): `labMiss()` says what is missing (day, answer about a cash count, category, total) and `lnGo()` goes there; `labForm()` puts the corrected reading in the entry form and `sv()` saves it with the same rules, without opening it. A question of the form (repeated entry, high amount) is shown in the Lab (`R.f`). The test and the corrections are recorded once, by a save hook (`labLearn`), also when the reading was finished in the form (More Details, `F.lab`). In the form, an entry that came from a receipt (`F.rcpt`) is never saved with a line without category. `rcR()` treats category 0 on a receipt of several lines as "not sure". "Analyze" shows only with pasted text and is main only until there is a result; with the AI on, photo and PDF share one button.
- **Icons Only** (`AP.ic='i'`, `icPass` in `ui-icons.js`): every button with an icon shows the icon alone (name in `aria-label`, shown by the existing hold hint in `busy-guard.js`). Text stays on: `.on2` buttons, `aria-pressed` choices, keys marked `~` at build time (confirmations, labels with `{placeholders}`), and buttons of one parent that would show the same icon. Labels drawn as buttons (`label.b` file pickers) and buttons with only a `.tag`/`.bdg` badge are handled too.
- **Coverage**: `tools/build.py icons_table` collects every `TR('…')` inside a button (also `c?TR('a'):TR('b')`), takes the first English word without punctuation (`ICV`, about 90 verbs), a leading symbol (`ICG`: `+ ✔ → ↻ 📷 🔒`…) or a per-key choice (`ICX`). Labels with placeholders match through a pattern (`ICRX`); a leading `+`/`📄`/`📷` outside the key (`+ ${TR('cn.wallet')}`) maps at run time (`ICGR`). About 30 new line icons (camera, file, clip, link, qr, user, merge, split, bell, spark, ban, hash, play, coin, flask, exit, send, clock, swap, sort, archive, cook, phone, chart, tag, pie, card…).
- Tests: `t_lab.cjs` (Create Transaction is the one main button and records the test), `t_icons.cjs` (main keeps text, tabs keep names, icon-only line actions with names, hold shows the name without tapping).

## v0.90.1: The Add-Item Line Keeps What Was Typed

The add line of a list is rebuilt on every render, so a redraw (picking a section with the chip, a sync, the day change, focus leaving the field) wiped the name, quantity and "to pantry" tick. `list-sections.js` now keeps a draft (`LAD`, per list) on every input/change, puts it back in `RH.post` and clears it in `ad()`. Same pattern as `NPV` in the new-product form. Test: `t_lists_sections.cjs`.

## v0.90.2: The App Name Fills the Main-Menu Header

On `home` the Back button is `display:none` (it only had `visibility:hidden`, still taking its width) and `fitT()` starts the title at 30px and shrinks only until it fits: the largest size touching no button, in every theme, text size and width (320 px Cyber used to show "Smoll."). Test: `t_header_name.cjs`.

## v0.90.3: The Header Title Refits When a Header Button Comes or Goes

A title fitted while the sync button was showing ("Settings" → "Confi.") stayed abbreviated afterwards, because `fitT()` only ran on render and resize. A `ResizeObserver` on `#t` now refits (one frame later) whenever its width changes. Test: `t_header_name.cjs`.

## v0.91.0: Layout Audit (Languages × Themes × Text Sizes), System Text Size, Deep-Linked Alerts, Biometric Fix

- **Audit**: a script drives every screen in 9 languages × 5 themes × 5 text sizes × 3 widths (320/360/412 px) and, by clicking every visible button, the forms and sheets they open; it reports clipped text, overlaps, off-screen elements and sideways scroll. Fixed: header titles go onto two lines before any abbreviation (then logo hidden, then tight spacing, then abbreviation); the bottom menu shrinks its labels to 8.5px and then wraps them; list names, the list switcher, the "fill with" buttons (read / paste / lab), the action grid and the amount field wrap instead of being cut; the meal-presence table in Settings fits 320 px; a button whose label is only a symbol (＋) shows its icon alone.
- **Text size**: until the user picks one ("System", the default) it follows the phone: `osFs()` measures what the WebView already scaled (`p`, px text) and the browser's rem scale (`r`); default = Normal × `r` when the WebView did not scale, a picked size is divided by `p` so it is absolute. Tests: `t_textsize_os.cjs`.
- **Alerts**: the recovery-code alert opens Settings → App Lock with the button marked and focused (`#lkrkb`); offline mode and first-sync alerts get a `hi` target too. Test: `t_alert_deeplink.cjs`.
- **Biometrics**: `verifyIdentity` now passes `maxAttempts: 99` (default 1 closed the dialog at the first wrong finger and, on a lockout, while Android opened the PIN/pattern screen, so the right pattern went nowhere); a lockout error (code 2/4) is asked once more. Test: `t_lock_bio.cjs`.

## v0.91.1: Own Calendar With a "Today" Button

The system date dialog cannot be extended, so every `input[type=date]` (tap, Enter or Space) opens `src/modules/date-picker.js` instead: month grid in the locale's week order, month and year selects, Today / Clear / Cancel, `min`/`max` respected, Escape and the Back button close it, and it fires normal `input`/`change` events. `data-today="any"` (the entry form) lets Today leave the field's month range; the form then moves to the current month. Test: `t_datepicker.cjs`.

## v0.92.0: Cloud Sign-Ins Shared With the Household

`src/modules/oauth-share.js`. A Google Drive / OneDrive / Dropbox sign-in made on one phone reaches the others: during each sync (after the member chain) the phone reads `oas-e<epoch>.json` (sealed with the current epoch key, written to every destination), takes newer entries and writes its own newer ones. Entries `{rt,at,c}` (refresh token, sign-in time, app client) or `{off:1,at}` (sharing turned off). Rules: newest `at` wins; a sign-in made on this phone (`sh` unset) is never replaced; a token is only taken for the same client id; received tokens are passed on as received (e.g. into a new epoch's file); only active destinations are shared. Tokens keep `at`/`sh` through refreshes (OneDrive rotates them). The welcome code carries them (`ds.oat`). After a removal or a phone swap newer than the sign-in, the owner gets an alert that opens the destination with "Revoke Access in the Account" (Google / Microsoft / Dropbox page), "Reconnect" and "Dismiss". Per-destination switch "Share with the Household's Other Phones" (default on). Test: `t_oauth_share.cjs`.

Household choice (v0.92.0, from a household's request): an administrator picks "One for the Whole Household" (default) or "Each Phone Its Own"; the choice is signed with the administrator's key (`oas-pol|house|mode|at|by`), travels in the same file and in the welcome code, and is only accepted when the signer is an active administrator in the member chain. In "Each Phone Its Own" nothing travels, received sign-ins are dropped and the file is emptied; every account then has its own app folder, so there is no conflict and sync meets at the shared destination.

## v0.92.2: Fixes After v0.92.1

- **False "someone left" alert**: `oasCut` counted ledger entries with `ak` (an acknowledgement flag, set on ordinary members) and, for sign-ins made before v0.92 (no `at`), every entry since the household began. It now counts only removals (`active:false`) or a replaced key (a `pub` different from the previous entry), and only after `oas0[p]`, the moment this phone's sign-in was first found in the household's file.
- **Header title cut with "…"**: besides the size observer, the title refits when a web font finishes loading (`document.fonts` `loadingdone`) and is checked again 0.7 s after each fit (at most twice per title and width).

## v0.92.3: Review Request Resolves on Save

- Opening a review request from the alert or Review (`rqOpen`) remembers the note (`F.rq0`); saving with the note untouched clears the request and shows a toast. Editing the note keeps it. The ✓ button still works.

## v0.92.4: Repeat on a Saved Entry, Search While Typing

- `recSync`: saving with "Repeat" on marks the entry `g11` and creates one monthly rule (before, the entry was not marked, so it looked like nothing happened and every retry added a rule). Reopening shows it on; identical copies are removed on save; turning it off removes the rule. Savings-plan rules are untouched.
- In & Out search filters while typing (`mvFind` redraws only `#mvl`), ignoring accents. Settings and Help searches keep the keyboard (`liveFind`).

## v0.92.5: Keyboard Blink in the Entry Form

- `render()` defers when it was not asked by a user event (`!window.event`) and a field of the open form (`#ov`) has focus; it runs on `focusout` (`_rp`). Background sync and the member refresh no longer replace the field being typed in.

## v0.92.6: Imported Review Requests, Title Measurement

- Imported entries live in the base data (`T`), with changes in `S.ov`. Deleting a field from `S.ov` let the base value come back: `rqPut` now blanks an imported note, and saving nulls any field removed from an imported entry.
- `tFits` compares exact (fractional) widths: integer `scrollWidth`/`clientWidth` with a 1 px tolerance let an overflow draw "…".

## v0.93.0: Duplicate an Entry

- `dupAsk`/`dupAt` (forms): the entry form gets "Duplicate"; the app calendar asks only the date. What is on screen is saved as a new entry through the normal save path (split, payment, tags, pantry items, credit: next instalment). Expiry dates move by the same number of days; odometer and review note are not copied.

## v0.93.1: Meals and the Shopping List

- `src/modules/meal-shopping.js`: every change to the scheduled meals goes through `mealTx(fn)`: what the meals from today on still need (minus the pantry) is computed before and after, and only the difference reaches the shopping list. Never push to or filter `S.ag` for planned meals outside it.
- List items keep the plans' part apart: `i.m` (g/ml/un) and `i.mq` (what the person had written, only if anything). A quantity edited by hand, or received from another household, becomes the person's (`lsOwn`). Items created before this version have no `m`, so they count as the person's.
- `qPt`/`qAdd`/`qBase` read and add written quantities; "550 gr" now enters the pantry as 550 g (it used to count 550 packages). Stock and need are compared in the product's own unit (`conv`).
- `planMeals` starts from the pantry minus what other plans will use, and skips people who already have that meal. A new meal plan over days with meals asks once (`mfClash`: keep or replace); replacing takes out only the people of the new plan (`mealOut`). A diet re-checks conflicts if its dates, meals or people changed.
- `planBuy` (the "to buy" of a proposal) is the same calculation as the approval. Ending a plan and deleting a meal or reminder ask for confirmation.

## v0.94.0: Meals and Diet Screens

- `src/modules/meal-ui.js` draws both meal plans and diets: one form (`planForm`), one conflict question (`clashUI`: replace all, keep all, or one by one; nothing preselected), one proposal (`propUI`), one card (`planCard`) and one bottom sheet (`mshUI`: recipe with what is in the pantry and what is missing, restrictions, free day). `generatePlan(kind, act)` replaces the old check-conflicts and generate steps.
- Handlers in HTML must be literal text (the build compiles them), so the choice buttons go through the closed table `MPA`/`mpDo`.
- The Agenda uses icon tiles (`CALI`; the emoji stays for text-only icon mode and the calendar files) and a meal row opens the same recipe sheet. A cooked or answered meal is shown as it was, with no swap.
- Meal alerts open the exact meal (`mealOpen`); diet alerts highlight the diet card. Generated plans and diets of the same day get a number in their displayed name (derived, nothing stored).
- `.mpg.g3` rows and the Plans tabs keep at least the longest word of each button (`min-width:min-content`), so words are never cut at the largest text size on a 340 px screen.
- Tests: `t_meal_ui.cjs` (real taps through the whole flow) and `t_meal_list.cjs`.

## v0.95.0: Audit of 25 Dec 2026

- **Handlers**: `codehole` (tools/handlers.py) now also refuses a `${..}` that is a statement of its own (`onclick="${x.go}"`): it reached the click as a text and nothing ran. It found the savings-coach buttons and the how-to-update choices. Pass a key and use a function (`coGap`, `updWay`).
- **Read-only visit** (`src/modules/visit.js`): `visSnap` builds the picture field by field (whitelist), `visSeal`/`visOpen` the file `smollspenda-visit.1.*`, `visMount` opens it in the same memory-only frame as the web link (`WLI.vis`). Anything new that is stored and should be visible to a visitor must be added to `visSnap` on purpose; nothing enters by itself. `?visit=1` opens the box on the online version.
- **Protected copies** (`src/modules/safe-copies.js`): every copy goes through `cpyData` + `cpySeal`; every reader through `sbText`. Never write household data to a file any other way.
- **Lists shared between households**: `xlInv` makes a v2 invitation (sealed, 48 h); `netPub` checks the folder address; `xlJoin` is the only way in.
- **Addresses**: `netOk` (https, or this computer in a browser) for everything the person types.
- **AI keys**: `IKS` in secure storage, loaded by `iaKLoad`; `IA.pv[].k` exists only in memory.
- **Screen guard**: `ScreenGuardPlugin.java` + `src/modules/screen-guard.js`.
- **APK build**: job `build` (no secrets) and job `publish` (installs nothing). `gh workflow run android.yml --ref <branch>` compiles a branch without publishing. Dependencies change only through `package-lock.json`.
- **Fields and icons** (`src/modules/field-fit.js`): a field whose text does not fit drops the part in brackets or takes a line of its own; emoji written by the app in tabs, chips and titles become the line icons of `ICP` (map `ICE`).
- Typed passwords survive a redraw with `pwKeep`; a deleted entry comes back with `mvUndo` as a new record; `askFor(selector, key)` says what is missing in an empty box.
- Tests: `t_visit.cjs`, `t_safe_copies.cjs`, `t_audit_fixes.cjs`; `t_workflows.cjs` checks the split.

## v0.96.0: Settings in two levels

- The entry shows one tile per group (`stTile`; descriptions `st.d-<group>`); `STGV` holds the open group. `stGroups(q)` builds the panels, `dad()` draws the level.
- **Never scroll to a Settings element by hand.** Name the line with `alHi([...])` (it opens the group through `stFind`) or a group with `stGo(group)`. Give the target an `id`; a selector `#g-<group>` is the fallback.
- A new panel marker (`PM`) must be listed in `STD`, or it lands in Advanced.
- The header arrow and the system Back return to the tiles; opening Settings again starts there; search looks in every group.

## v0.97.0: sync that never loses data, Capacitor 8

- `CN.m2.run` new options: `flush` (what goes out is first safe on the phone), `lk` (the member chain could not be read: nothing at the destination is written over), `keep` (collections whose order on this phone stays), `moved(prev,next,mv,may)` (accounts changed place). New results: `late`, `moved`, `recon`, `healed`, `replaced`.
- **`sySet` is the only way a sync result replaces `S`.** It saves, follows the open form, and throws when there is no room, so the sync state stays as it was.
- **Restoring an older state by code:** keep `S.nv` when the person chose it (it goes out as an edit); set `S.nv.syt=-1` when the app did it alone (the household's data wins).
- An operation may carry `al` (dropped id -> its previous one), so tidying a log never turns an informed edit into a conflict. New identifiers carry the device: `adds#123~ab1@uid`.
- Capacitor 8.6, versions at least two weeks old when chosen (9 exists; 8 is still maintained). Java 21, Android 7 or later. `targetSdkVersion` stays 34 (`prepare-android.mjs`), and `SystemBars` is told not to touch the insets, so no screen changes (roadmap D22).
- `DeviceUnlockPlugin.java` takes the place of `@capgo/capacitor-native-biometric` on Android: its version 8 no longer accepts the phone's PIN or pattern. The package stays only for iPhone (`android.includePlugins`).
- v0.97.1 (until v0.98.0): `@capacitor/local-notifications` was held at exactly 8.2.1. From 8.3 on it asks for `SCHEDULE_EXACT_ALARM` and, without that grant (the default on Android 14), `schedule()` opens the system's Alarms page. The signing job now stops when the APK holds a permission outside a fixed list. Before moving a plugin up, read the difference in its Android code.
- `docs/DATA_MODEL.md`: one page with every stored key, checked by `t_sync_keys`.
- Fuzz test with other seeds: `FROM=1000 N=300 STEPS=300 node tests/t_sync_fuzz.mjs`; one seed: `node tests/t_sync_fuzz.mjs 67`.

## v0.98.0: Capacitor 9, newest Android screen rules, iPad

- Capacitor 9.2, plugins 9, Playwright 1.66: `npm audit` reports nothing. Needs Node 24, Java 21, Xcode 27. Android 8 or later (API 26), rules of Android 17 (target 37).
- **The app is drawn under the system bars.** The page clears them with `env(safe-area-inset-*)` on the four sides (`t_safe_area`); on older web views Capacitor pads the window itself. `PhoneSystemPlugin.java` gives the bars the theme's colour (`psBars` in `phone-system.js`) and repeats it after Capacitor repaints them.
- **Secure storage 9 moves every item to one new encrypted file** on first use. An item it cannot open stays behind and would read as "does not exist"; `CN.store.get` asks `PhoneSystem.unmoved()` and treats it as a failed read, so no new household keys are ever created by mistake.
- **Exact alarms:** the permission is removed from the manifest and reminders ask for the exact minute only up to Android 11 (`ntExact`). Otherwise the plugin opens the system's Alarms page.
- **Home network:** `ACCESS_LOCAL_NETWORK` is asked for before the first contact with a device at home (`lanAsk`: requests to a local address, the computer linked to the phone). Android 17 and later only.
- **Update check on emulators:** `gh workflow run android.yml --ref <branch> -f quick=true` compiles, installs the published version on Android 14 and 16, saves keys, updates to the new one and checks them, reminders, files, the screen in front and crashes. `-f from_run=<run>` reuses an APK already compiled. Pictures are in the log (`PIC`, base64).
