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

## Before v1.0 — 28/40

### ⬜ V06 · 👤 Android developer verification: decide before giving the app to anyone (not urgent for the family) (B: soon after)

1. **Corrected on 25 Dec 2026.** The January 2027 start covers seven app **stores** (Google Play, Oppo's store and others). An APK downloaded from GitHub is affected only when Google extends it to every way of installing, over the following months, with no date for Portugal or Spain.
2. The free account (limited distribution) probably does not fit: Google's help says it accepts only package names never seen on Android, and `app.smollspenda.family` is already on phones. Changing the name would mean a new app and moving every household's data.
3. When it arrives, a phone of the family allows the app once (Developer options → allow apps from unverified developers, restart, wait 24 hours, choose «indefinitely»).
4. Before a public v1: full account (25 USD once, with identity document), so that other people need none of that.

Sources: <https://developer.android.com/blog/posts/android-developer-verification-2027> · <https://developer.android.com/developer-verification/guides>

### ✅ V01 · 👤 Test on real phones: what is left

_Done: 2026-12-30_

1. Done by you and seen in the reports: first start, entries, lists and pantry on three phones, joining by QR, the web version linked to the phone.
2. v0.98.1 on the three phones: open, unlock with a **wrong finger several times and then the pattern**, see that everything is there and sync.
3. Write an expense **while** «Sync Now» is running: it must stay.
4. Go through the 9 languages once (Home, Lists, Pantry, Finance, Help): look for cut or wrong-language text.
5. Offline mode on: write something, nothing leaves; turn it off and see it arrive on the other phone.
6. Tablet, if you have one.
7. If something fails: Help › Logged Errors › copy the report and send it to me.

### ⬜ V11 · 👤 Recovery drill (A: before the phase ends)

1. On a test phone: restore from a backup (Everything and Choose What to Restore), from the vault and from the family recovery package.
2. Lost phone: an administrator's (vault + «Invalidate the Lost Phone») and a member's («Replace the Phone of …»).
3. After a phone replacement: change the shared folder's password at the provider and give the new one to the household (the lost phone still knows the old one).

### ⬜ V10 · 👤 Closed beta: 2 or 3 real families for 2 to 4 weeks (A: before the phase ends)

1. Include a modest phone. At the end, ask for the error log (Settings → Data).

### ✅ V12 · 👤 ✋ Approve freezing the data model

_Done: 2026-12-30_

1. Prepared: one page with everything the app stores, `docs/DATA_MODEL.md`.
2. Decided on 25 Dec 2026: accounts and piggy banks get fixed numbers (v0.99.0). With v0.99.0 working on the three phones, mark this item to approve freezing the data model.

### ✅ V02 · 👤 Google Drive: publish the app (one button)

_Done: 2026-12-30_

1. Done: project, Branding, Drive permission, Android client, and the sign-in working on your phones.
2. **Audience → Publish app** (from Testing to In production). While it is in Testing only the people you listed can sign in and **each sign-in expires after 7 days**.
3. Optional, free: brand verification, so the screen shows the name and logo and no longer says «not verified». Needs a domain of yours (V07).

Sources: <https://developers.google.com/workspace/drive/api/guides/api-specific-auth> · <https://support.google.com/cloud/answer/15549945> · <https://support.google.com/cloud/answer/7454865> · <https://developers.googleblog.com/improving-user-safety-in-oauth-flows-through-new-oauth-custom-uri-scheme-restrictions/>

### ✅ V03 · 👤 OneDrive: register the app (personal Microsoft accounts)

_Done: 2026-12-12_

1. entra.microsoft.com → **App registrations → New registration**, name SmollSpenda, account type **Personal Microsoft accounts only** (the app uses only these).
2. Redirect: platform **Mobile and desktop** with `app.smollspenda.family://oauth`; for the web version, platform **Single-page application** with the site address.
3. **API permissions → Microsoft Graph → Delegated**: `Files.ReadWrite.AppFolder` and `offline_access` (only the app's own folder).
4. Copy the **Application (client) ID** and send it (goes to `ms.id`).
5. Verification: Microsoft's **publisher verification** (blue badge) is free but needs a business Microsoft AI Cloud Partner Program account and a work or school account; apps registered with a personal account cannot get it. Personal accounts can still use the app: the consent screen shows the name and that the publisher is unverified, without blocking. Fine for the beta and v1.

Sources: <https://learn.microsoft.com/entra/identity-platform/publisher-verification-overview>

### ⬜ V04 · 👤 Dropbox: register the app (optional: only if you want Dropbox in v1) (C: when convenient)

1. dropbox.com/developers/apps → **Create app** → Scoped access → **App folder** → name SmollSpenda.
2. **Permissions**: `files.content.read` and `files.content.write`. **Settings → Redirect URIs**: the same two addresses. **Branding**: add an icon.
3. Copy the **App key** and send it (goes to `dropbox.id`).
4. A new app is in development status: up to 500 linked users, enough for the beta. When 50 users link it, you have two weeks to press **Apply for production** (free review: branding rules, least permissions).

Sources: <https://docs.dropboxapi.com/dropbox-api/docs/developer-resources/developer-guide>

### ✅ V05 · 🛠 Cloud IDs in the app: Google Drive and OneDrive

_Done: 2026-12-25_

1. Google Drive and OneDrive: IDs in the app, sign-in used on the owner's phones since 21 Dec 2026 and shared with the household's other phones (v0.92). Dropbox goes in when V04 is done.

### ✅ V08 · 🤝 Home page and privacy policy (for Google brand verification and app stores)

_Done: 2026-12-30_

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

### ⬜ V14 · 👤 iPhone and iPad in v1: test on the owner's iPad (paused since 28 Dec 2026, by the owner) (B: soon after)

1. Decided on 25 Dec 2026: iPhone and iPad come in, with the owner's iPad as the test device.
2. Ready and compiled (25 Dec 2026, in the public repository). In a simulated iPad with iPadOS 27 it opens, keeps the household keys after a restart, writes files and answers the unlock question.
3. To do: install it on the owner's iPad 9 (iPadOS 27.2.1) with Sideloadly and go through the test card. SideStore is on hold: the app it needs left the App Store in December 2026.
4. For people outside the family: the Apple developer account (99 USD a year) and TestFlight or the App Store; without it each person signs the app with their own Apple ID.

### ✅ D24 · 🛠 Fixed numbers for accounts and piggy banks, data schema 13 (v0.99.0)

_Done: 2026-12-25_

### ✅ U41 · 🛠 Piggy banks of one person together, with the total, and money moved between two in one entry (v0.99.0)

_Done: 2026-12-25_

### ✅ U43 · 🛠 Income received in cash goes straight to the wallet; places of cash in the order each household wants (v0.99.0)

_Done: 2026-12-26_

### ✅ U45 · 🛠 The recovery vault that already exists is shown, saved again with the same key and can have its key tested (v0.99.0)

_Done: 2026-12-26_

### ✅ U46 · 🛠 Entries filtered by how they were paid or received, with the total; cash stands out with its place (v0.99.0)

_Done: 2026-12-26_

### ✅ U47 · 🛠 The same person in two records is noticed and joined into one; a second phone no longer enters as a new person (v0.99.1)

_Done: 2026-12-27_

### ✅ U48 · 🛠 A cloud sign-in that ended says so and is renewed with one tap; review requests listed once (v0.99.1)

_Done: 2026-12-27_

### ✅ U49 · 🛠 Bank statement in PDF, any bank, each line checked against the balance (v0.99.1)

_Done: 2026-12-27_

### ✅ U50 · 🛠 A transfer is always From → To, with the same places on both sides, also from a piggy bank straight to a wallet (v0.99.3)

_Done: 2026-12-27_

### ✅ U51 · 🛠 A refund settles what a person owes, and refunds already recorded are recognised and asked about (v0.99.3)

_Done: 2026-12-27_

### ✅ U52 · 🛠 One sign-in for the household or one per phone: a single choice instead of a button and a box (v0.99.3)

_Done: 2026-12-27_

### ✅ U53 · 🛠 Pantry: only expiry dates written by hand alert; estimates are optional (v0.100.0)

_Done: 2026-12-28_

### ✅ U54 · 🛠 Sync: a field taken off an entry stays off on every phone (v0.100.1)

_Done: 2026-12-28_

### ✅ U55 · 🛠 Statement check: more PDF layouts, files without a name, and a sample without data when one is not recognised (v0.100.2)

_Done: 2026-12-28_

### ✅ U56 · 🛠 Statement check: short or misspelt names, purchase dates, one transfer split into parts, choosing by hand, names learned, receipts told apart (v0.100.3); search from either side (v0.100.4)

_Done: 2026-12-28_

1. `src/modules/statement-check.js`: a name in common is worth more than the day; when only the amount agrees the app asks, never assumes.
2. What the person says of a line is kept in `S.bkl` and teaches the names for the next statements.

### ✅ U44 · 🛠 Monthly check with the bank statement: what is confirmed, what is missing, what was typed wrong, and what probably explains the difference (v0.100.0)

_Done: 2026-12-28_

### ⬜ D25 · 🛠 A phone on an older data version than the household stops syncing by itself and asks to update (A: before the phase ends)

### ✅ U57 · 🛠 Statement check: confirm entries of up to 15 days before the statement starts (late charges) (v0.100.5)

_Done: 2026-12-29_

1. The period already comes from the file's own dates; before, an entry more than 6 days before the first line showed as missing (`src/modules/statement-check.js`).
2. Match the bank line to an entry dated up to 15 days earlier, not yet settled by a finished check (`bkc`) or still waiting (`bkw`): same amount and alike name matches (up to 20 days apart, so a monthly payment is not taken); amount only is asked (up to 15).
3. Unmatched earlier entries are never reported: the previous statement may already have them.

### ✅ U58 · 🛠 Statement check: several statement files at once, each movement counted once (v0.101)

_Done: 2026-12-29_

1. Banks limit the days of each export. `bkLoad` takes several files (or adds one later); `scMerge` keeps one copy of a repeated movement and says which days no file covers.

### ✅ AL1 · 👤 ✋ Logic audit: fixed in v0.104 (wrong today, in normal use)

_Done: 2026-12-30_

1. L01: "Unexplained difference" compares different days: entries dated later (this month or next), or after the day of the bank balance typed in, count as a difference.
2. L02: Receipt: card balance printed twice is added up (1.85 becomes 3.70), and "SALDO NO CARTAO" printed among the items becomes an item.
3. L03: Monthly rules: an identical second rule is accepted without a word, and posting a rule does not check whether the same amount is already there (statement, or a rule with another name).
4. L04: One person on two phones: the same rule, or its entry, made on both stays twice and nobody is told (the warning only compares different people).
5. L05: Receipt import: "Correct Receipt" before importing switches the repeated-entry check off.
6. L06: Completing an entry with a receipt whose total differs by cents erases the split payment: the cash part goes to the bank.
7. L08: Tithe: correcting the amount of an envelope does not change what is owed.

### ✅ AL2 · 👤 ✋ Logic audit: fixed in v0.104 (happens in specific situations)

_Done: 2026-12-30_

1. L07: A monthly rule paid by credit card keeps the bill month of the first time.
2. L09: Archiving a piggy bank at the bank that still has money creates a false difference.
3. L10: Tithe settings rewrite the past: a new percentage reopens delivered months; hiding it or moving "count from" changes piggy bank balances (needs a decision).
4. L11: Income dated in the future already owes tithe (needs a decision).
5. L12: A monthly income into a piggy bank outside the bank forgets where its tithe comes from.
6. L13: A cash place counts entries that have not happened yet, against DECISIONS ("what is there now").
7. L14: Editing an entry of another month and pressing Today keeps the old month with today's day.
8. L15: The repeated-entry warning stops at the turn of the month.
9. L16: Rules are recognised by name: two different ones with one name hide each other, and renaming one offers again what was posted.
10. L18: Two cash places counted at the same time on two phones: one count is lost without a warning.
11. L19: Two custom categories created at the same time on two phones: one disappears and its entries show under the other.
12. L20: "cloud-share: conflito": a destination that did not answer is taken as "no file"; the copies stay different and are never made equal.
13. L22: Card balance counts as usable before the day printed on the receipt.

### ✅ AL3 · 👤 ✋ Logic audit: fixed in v0.104 (rare or harmless)

_Done: 2026-12-30_

1. L17: Deleting the entry of a posted rule does not offer it again.
2. L21: A joint purchase paid mostly with a store card gives negative outflows for the month.
3. L23: A rule with a negative amount is posted as money received.
4. L24: A rule or instalment of day 31 is dated 31 February.
5. L25: Card balance earned and used on the same day depends on the order written.
6. L26: The rule that lets a hand-written entry replace the one brought by the statement never runs since tags became codes; the app asks instead.

### ✅ SX1 · 🛠 SmollSpeak: stable names for screens, buttons and data, an exportable report and a skill for other agents

_Done: 2026-12-31_

1. Every part of the app has a stable name; the report states version and schema, so older versions can be read.
2. The report carries entries, accounts, wallets, cards and rules; never keys, PINs or passwords.

### ⬜ SX2 · 🛠 Adjustment file: import corrections with no duplicates and no repeats (A: before the phase ends)

1. Shows what will change before applying; all or nothing; the same file never applies twice; can be undone.
2. Entries without a permanent id (posted by a monthly rule, adjustments) are found by date, amount and name; the old values are checked before any change. The file says its SmollSpeak version.

### ⬜ SX3 · 🤝 Money audit: app report against the statements from 2 Nov to 31 Dec (A: before the phase ends)

1. The statement of the whole period is one file (132 lines, balances unbroken); the other two are pages of it. The app report is still missing.
2. Looks for gaps, errors and purchases paid in cash; purchases in Spain may leave the bank days later.

### ⬜ RC1 · 🛠 Receipts: one Save, which also learns (A: before the phase ends)

1. After SX3. Receipt Lab: "Save Corrections and Learn" goes away; one Save makes the entry, records the test and learns the categories (today: labOk, then labMk opens the form, then sv).
2. Nothing is saved while an item has no category: the app goes to the first one missing. The same in the entry form when it came from a receipt.
3. Shop, date and how it was paid are seen and changed before Save, because the form no longer comes after. Pantry items and other details: "More Details" takes the reading to the form, which is then the only Save.
4. Keep the repeated receipt check (number, date and total) and the learning when only the category changed.
