# Checklist to the public beta and v1.0

Generated from `docs/roadmap.json` by `node tools/roadmap.cjs` — edit the JSON, not this file. ✅ done · ⬜ open · 👤 owner · 🛠 development · 🤝 both · ✋ an authorisation for development to act.

## Before the public repository (beta testers) — 17/17

### ✅ P01 · 👤 GitHub: keep your email private (stops it from coming back)

_Done: 2026-11-30_

1. github.com → your photo → **Settings → Emails**.
2. Tick **Keep my email addresses private**: edits made on the GitHub website then use the address `ismaelmatoso@users.noreply.github.com`.
3. Tick **Block command line pushes that expose my email**.
4. Why: the edits made on the website (relay URL, licence) were signed with your personal address; this setting prevents it from happening again.

### ✅ P02 · 👤 ✋ Authorise rewriting the author of the 3 website edits in the public repository

_Done: 2026-11-30_

1. The public repository `smollspenda-app` has 3 commits made on the website (licence) signed with your personal address.
2. Only the author changes to the private address; the files stay exactly the same. It needs a force push to `main` of that repository.
3. Do P01 first, otherwise the next website edit brings the address back.
4. Tick this item to authorise it: development does it and checks it.

### ✅ P03 · 🛠 Private repository: the website edit (relay URL) gets the private address

_Done: 2026-11-30_

1. Rewritten together with the v0.51.0 push; `git log` of `main` shows only the private address.

### ✅ P04 · 👤 Protect the GitHub account

_Done: 2026-11-30_

1. **Settings → Password and authentication**: two-factor authentication on, recovery codes kept outside the phone.
2. **Settings → Developer settings → Personal access tokens**: only the `PUBLIC_REPO_TOKEN` token (fine-grained, only `smollspenda-app`, Contents read/write).
3. **Settings → Applications**: remove anything you do not recognise.

### ✅ P05 · 👤 Public repository: secret scanning and push protection

_Done: 2026-11-30_

1. `smollspenda-app` → **Settings → Code security** → turn on **Secret scanning** and **Push protection** (free for public repositories).

### ✅ P06 · 👤 Suggestions relay (your email stays out of the app)

_Done: 2026-12-01_

1. script.google.com → open the suggestions project → Code.gs: delete everything and paste the current `relay/Code.gs` → Save (disk icon).
2. Project Settings (gear) → Script properties → Add script property: name `TO` (capital letters), value your private email → Save script properties.
3. Pick `testRelay` in the function menu above the editor → Run → Review permissions → choose your Google account → Advanced → Go to the project → Allow. Then Run again: the email `[SmollSpenda] relay test` must arrive (look in Junk too).
4. Deploy → Manage deployments → pencil → Version: New version → Deploy. Execute as: Me. Who has access: Anyone. A saved script is NOT live until a new version is deployed.
5. Open the /exec URL in a browser: it must show `{"ok":true,"relay":"smollspenda","version":2,"configured":true}`. `configured:false` = step 2 is wrong; a sign-in page = access is not Anyone; an error page = step 4 was not done.
6. In the app: Help & Suggestions → write a NEW text of 15+ characters (never the same as an earlier test) → Save Suggestion → it must say Sent; the email arrives within a minute.
7. If it still fails: script.google.com → Executions (left menu) lists every call and its error; paste it to development.

### ✅ P07 · 👤 Public releases token (PUBLIC_REPO_TOKEN)

_Done: 2026-11-30_

1. Fine-grained token, only `smollspenda-app`, Contents read/write, saved as the secret `PUBLIC_REPO_TOKEN`.

### ✅ P08 · 👤 AGPL-3.0 licence in both repositories

_Done: 2026-11-30_

1. `LICENSE` present in the private repository and in `smollspenda-app`.

### ✅ P09 · 🤝 Clean history as the new main

_Done: 2026-11-30_

1. `main` replaced by the clean history (old one kept as `main-old`). Checked: 124 commits, one author (private address), no assistant lines, no personal data in files; the only exception was the website edit fixed in P03.

### ✅ P10 · 🛠 Build fixed (no APK since v0.48)

_Done: 2026-11-30_

1. Cause: a second `npm i --no-save` removed TypeScript before the UI tests. Both tools are now installed in one step and the code checks find TypeScript in any install.
2. Every push is now followed by a check of the build result.

### ✅ P11 · 🛠 Releases marked as pre-release (beta) while below v1.0

_Done: 2026-11-30_

1. Both repositories. The app reads the release list, so installs below v1.0 still see the pre-releases; from v1.0 on only stable releases.

### ✅ P12 · 👤 Update your phone from v0.40.3 and test the suggestion relay

_Done: 2026-11-30_

1. In the app: **Settings → Backups → Export Backup** and keep the file outside the phone.
2. Install the new APK over the current one (same signing key, data stays). Checked here: same data schema (12), everything intact.
3. If Android refuses the update (different key): uninstall, install, **Restore Backup** with that file.
4. **Help & Suggestions** → send a suggestion longer than 15 letters: it should reach your inbox within a minute (subject `[SmollSpenda]`).

### ✅ P13 · 👤 Public repository page: About and README

_Done: 2026-11-30_

1. `smollspenda-app` → **About** (⚙): description `SmollSpenda: family app for responsible shopping, less food waste, budget planning and savings, with shared lists, pantry and meal planning. Private, encrypted, offline-first. Android + PWA in 9 languages.`
2. Topics: `family-finance budgeting savings shopping-list pantry meal-planning food-waste privacy offline-first end-to-end-encryption android pwa multilingual`.
3. Check that the README shows no email and links the licence and Ko-fi.
4. Links to the download must point to `/releases`, not `/releases/latest`: GitHub's "latest" skips pre-releases, so it would show v0.47.0.

### ✅ P14 · 👤 Delete the main-old branch (after P12)

_Done: 2026-11-30_

1. It keeps the old history (with the personal addresses). Once the new APK is installed and working: private repository → **Branches** → delete `main-old`.

### ✅ P15 · 🤝 Final check before opening to beta testers

_Done: 2026-12-06_

1. Checked on 6 Dec 2026: every commit on main in both repositories is signed with the private GitHub address and carries no assistant lines. What is left (old tags and branches outside main) is P16.

### ✅ P16 · 👤 Remove the old tags and branches outside main in the private repository

_Done: 2026-12-07_

1. The tags v0.38 to v0.47.0 still point to the old history (13 commits with assistant lines, 3 with the personal e-mail); v0.67.0 and v0.67.1 point to a commit that was redone (assistant lines). The branches wip/cash-places and wip/ux-simplification are already merged. The branches wip/cdn-pins, wip/qr-join and wip/web-link (v0.76 to v0.78) are also left to delete once merged.
2. Deleting them removes those tags and the three branches; main, the public repository and its releases do not change. It cannot be undone.
3. Tried on 7 Dec 2026: both git push and the GitHub API refused the deletion from the development session, so it has to be run from your account.
4. In the terminal of your Codespace for `smollspenda` (or any clone logged in as you), run: `git push origin --delete v0.38 v0.39 v0.40 v0.40.1 v0.40.2 v0.40.3 v0.41.0 v0.42.0 v0.43.0 v0.44.0 v0.45.0 v0.46.0 v0.46.1 v0.47.0 v0.67.0 v0.67.1 wip/cash-places wip/ux-simplification wip/cdn-pins wip/qr-join wip/web-link`
5. Check with `git ls-remote --heads --tags origin`: only `refs/heads/main` and the recent tags (v0.51.0 onwards) must remain. Then tick this item.
6. Done on 7 Dec 2026 by the owner; checked from the development session: only refs/heads/main remains and none of the old tags.

### ✅ D07 · 🤝 Nextcloud sync on the phone fails with "Failed to fetch" although the connection test passed (v0.52.0 now names the server; find the real cause)

_Done: 2026-12-07_

1. Open Settings, Sync and Devices: read the message on the Nextcloud row (it now says which server did not answer)
2. Check whether the address only works on the home Wi-Fi, whether it is https with a valid certificate, and whether the app is the APK (not the browser version)
3. Send the diagnostic report (Destinations and Recent events) if it still fails
4. Marked as solved by the owner on 7 Dec 2026.
5. Real cause found and fixed in v0.80.0: in the Android app, Capacitor's native HTTP throws on a 304 (Not Modified) reply, so every sync whose files had not changed failed as "no response"; the connection test passed because it sends no ETag. Unchanged files are now detected with HEAD.

## Before v1.0 — 1/15

### ⬜ V06 · 👤 Android developer verification (needed for installs outside Google Play) (A: before the phase ends)

1. Google now requires apps installed on certified phones to be registered by a verified developer: enforcement started on 30 Sep 2026 in Brazil, Indonesia, Singapore and Thailand, and reaches the rest of the world from 2027. Unregistered apps only install through ADB or a slower «advanced flow».
2. Free option now: **Android Developer Console** → limited distribution account (Google account with 2-step verification and a payments profile, no ID): up to 20 authorised devices, enough for the family and a closed beta.
3. Before public distribution: full account (25 USD one-time fee plus identity check) and register the package `app.smollspenda.family` with the signing key.

Sources: <https://android-developers.googleblog.com/2026/03/android-developer-verification-rolling-out-to-all-developers.html>

### ⬜ V01 · 👤 Test on a real Android phone (and a tablet if you have one) (A: before the phase ends)

1. First start: language and currency detected; the wizard.
2. Change through the 9 languages and open Home, Lists, Pantry, Finance and Help: look for cut or wrong-language text.
3. Create an expense, a list, a pantry product and a reminder with «Alert on Home»; close and reopen.
4. Two phones: invitation, safety code, welcome code; then «This Phone Replaces My Lost Phone».
5. Offline mode: nothing leaves the phone.
6. Tablet: the screen uses a centred column and tiles in several columns.
7. QR (two phones side by side): on both phones Settings › Link a Device: the new one shows its code, yours reads it (Read the New Device's Code), check the number matches, pick Another Device of Mine, and let the new one read the welcome. Allow the camera when Android asks. Then try Import › Show QR for the Reader with the Receipt Reader.
8. Web linked to the phone: on a computer at home open the online version › Use With the Phone; on the phone Settings › Link to a Computer; add an entry on the computer and check it appears on the phone (and syncs).
9. If something fails: **Settings → Data → export the error log** and send it.

### ⬜ V11 · 👤 Recovery drill (A: before the phase ends)

1. On a test phone: restore from a backup (Everything and Choose What to Restore), from the vault and from the family recovery package.
2. Lost phone: an administrator's (vault + «Invalidate the Lost Phone») and a member's («Replace the Phone of …»).
3. After a phone replacement: change the shared folder's password at the provider and give the new one to the household (the lost phone still knows the old one).

### ⬜ V10 · 👤 Closed beta: 2 or 3 real families for 2 to 4 weeks (A: before the phase ends)

1. Include a modest phone. At the end, ask for the error log (Settings → Data).

### ⬜ V12 · 🤝 Freeze the data model (A: before the phase ends)

1. After v1.0 every change of what is stored needs a migration step. Development prepares a one-page summary of the stored data; you approve it.

### ⬜ V02 · 👤 Google Drive: register the app and avoid security warnings (free) (A: before the phase ends)

1. console.cloud.google.com → new project **SmollSpenda** → **APIs & Services → Library → Google Drive API → Enable**.
2. **Google Auth Platform → Branding**: app name SmollSpenda, support email, logo optional. **Audience**: External.
3. **Data Access**: add only `https://www.googleapis.com/auth/drive.appdata`. It is a **non-sensitive** scope (the app only sees its own hidden folder), so Google shows **no “unverified app” screen** and needs **no security assessment**.
4. **Clients → Create client**: type **Android**, package `app.smollspenda.family`, SHA-1 `AD:A0:53:76:D3:1A:27:E1:6E:10:79:68:75:97:34:7B:70:D4:CB:53` (read from the published APK; no keystore or password needed). Then **Advanced settings → Enable custom URI scheme** (new Android clients have it off). For the web version, a second client of type **Web application** with the site address.
5. **Audience → Publish app** (from Testing to In production). In Testing only up to 100 test users and every sign-in expires after 7 days; in production anyone can use it.
6. Optional, free: **brand verification** so the consent screen shows the name and logo. Needs a home page and a privacy policy on a domain you prove you own in Google Search Console (a GitHub Pages site can work; a custom domain always does). See V08.
7. Send the client IDs (they are not secrets): development puts them in `www/config.js` and tests on the phone.
8. Progress (owner, 8–11 Dec 2026): Branding filled (home page, privacy, terms, support e-mail), test user added, Android client created. Left: send the Android Client ID, web client later, then Publish app.

Sources: <https://developers.google.com/workspace/drive/api/guides/api-specific-auth> · <https://support.google.com/cloud/answer/15549945> · <https://support.google.com/cloud/answer/7454865> · <https://developers.googleblog.com/improving-user-safety-in-oauth-flows-through-new-oauth-custom-uri-scheme-restrictions/>

### ⬜ D10 · 🛠 Google Drive on Android: Google no longer accepts custom URI scheme redirects for Android OAuth clients, which is how the app signs in today (app.smollspenda.family://oauth); needs the Android authorization API (Google Identity Services) through a native plugin, or an https App Link redirect; until then use OneDrive, Dropbox, Nextcloud or S3 on Android (A: before the phase ends)

1. Workaround in place since v0.80.2: the Android client has "Enable custom URI scheme" on, so the browser sign-in works. Google may remove that switch; the lasting fix is the Android authorization API (Google Identity Services) with a native plugin.

### ✅ V03 · 👤 OneDrive: register the app (personal Microsoft accounts)

_Done: 2026-12-12_

1. entra.microsoft.com → **App registrations → New registration**, name SmollSpenda, account type **Personal Microsoft accounts only** (the app uses only these).
2. Redirect: platform **Mobile and desktop** with `app.smollspenda.family://oauth`; for the web version, platform **Single-page application** with the site address.
3. **API permissions → Microsoft Graph → Delegated**: `Files.ReadWrite.AppFolder` and `offline_access` (only the app's own folder).
4. Copy the **Application (client) ID** and send it (goes to `ms.id`).
5. Verification: Microsoft's **publisher verification** (blue badge) is free but needs a business Microsoft AI Cloud Partner Program account and a work or school account; apps registered with a personal account cannot get it. Personal accounts can still use the app: the consent screen shows the name and that the publisher is unverified, without blocking. Fine for the beta and v1.

Sources: <https://learn.microsoft.com/entra/identity-platform/publisher-verification-overview>

### ⬜ V04 · 👤 Dropbox: register the app (free production approval later) (A: before the phase ends)

1. dropbox.com/developers/apps → **Create app** → Scoped access → **App folder** → name SmollSpenda.
2. **Permissions**: `files.content.read` and `files.content.write`. **Settings → Redirect URIs**: the same two addresses. **Branding**: add an icon.
3. Copy the **App key** and send it (goes to `dropbox.id`).
4. A new app is in development status: up to 500 linked users, enough for the beta. When 50 users link it, you have two weeks to press **Apply for production** (free review: branding rules, least permissions).

Sources: <https://docs.dropboxapi.com/dropbox-api/docs/developer-resources/developer-guide>

### ⬜ V05 · 🛠 Put the cloud IDs in the app and test each sign-in on the phone (A: before the phase ends)

1. After V02–V04. If Google refuses the return address, switch to the single-slash form `app.smollspenda.family:/oauth` for Google only.
2. Google (v0.80.2): Android client ID in www/config.js; the app returns to app.smollspenda.family:/oauth2redirect (single slash, the form Google wants for a custom scheme) and the Android intent filter now matches the scheme alone. To confirm on the phone: Settings › Sync and Devices › Sync Destinations › Google Drive (your Gmail must be a test user).

### ⬜ V08 · 🤝 Home page and privacy policy (for Google brand verification and app stores) (B: soon after)

1. Done (v0.78.4): the Privacy Policy and the Terms of Service are on the site (`privacy.html`, `terms.html`) in the 9 languages, covering Google Drive, OneDrive, Dropbox, Nextcloud/WebDAV, S3 and the AI providers; linked from Settings and the home page. Text in `tools/legal_text*.py`, generated with `python3 tools/gen_legal.py`.
2. You verify the domain in Google Search Console and add it to **Branding → Authorised domains**. Google may not accept a `github.io` address as an authorised domain (it belongs to GitHub), so a domain of your own (V07) is the clean way.

### ⬜ V07 · 👤 Brand and domain (B: soon after)

1. Search `smollspenda` and similar names: EUIPO (EU), INPI (Portugal), WIPO Global Brand Database; classes 9, 36 and 42.
2. Domain: `smollspenda.app`, `.com`, `.pt` at a registrar; turn on auto-renew.
3. If something similar exists in the same area, talk to an intellectual property lawyer first.

### ⬜ V09 · 👤 Native speakers review the translations (B: soon after)

1. One person per language; priority IT, UK, RU, NL, then EN, ES, FR, DE. Send them `docs/TUTORIAL.<language>.md` and the app in their language.
2. Ask only for: sentences that sound translated, wrong finance terms, recipes or products not used in their country.
3. Collect «current text → suggested text» and send it.

### ⬜ V13 · 👤 Stores (optional): Google Play or F-Droid (C: when convenient)

1. Both need a privacy policy (V08) and screenshots (already generated in 9 languages). Google Play also covers V06.

### ⬜ V14 · 👤 ✋ Decide about iPhone for v1 (C: when convenient)

1. The iOS build exists but was never tested on an iPhone. Tick to leave iPhone out of v1 (the web version works on iPhone); leave a note if you want it in.
