# Upgrading SmollSpenda Without Losing Data

Portuguese variant: [`UPGRADING.pt.md`](UPGRADING.pt.md).

## Summary

| Your version | New version | What to do |
|---|---|---|
| before v0.32 | any | **Backup and restore** (the data model changed in v0.32; restoring converts it). |
| v0.32 up to v1.0 | latest | **Install over** (pre-release: a backup first is a good idea). |
| v1.x | v1.y (higher y) | **Install over.** Guaranteed. |
| v1.x | v2.x (next major version) | **Install over with conversion**: the app converts the data and keeps a safety copy first. |
| any | a jump of several major versions, or going back | **Backup and restore** (safest). |

"Install over" means installing the new version on top of the old one (on Android, the same APK signed with the same key; the data stays on the phone).
"Backup and restore" means *Settings → Copies and Recovery → Is Your Data Protected? → Export Backup (JSON)*, installing the new version and *Restore a Copy → From a Copy File*.

The app shows this table in *Settings → Data → Compatibility Notes* and, when you pick a new file in *Update the App Manually*, tells you which of the two paths fits your version.

## How the App Converts Old Data

* Data has a version (`SCHEMA`, stored as `sch`). Exported backups carry it (`schema`).
* **Whenever the data architecture changes**, the code adds a step to `MIGS` (`src/base.html`): `{to:N+1, note, up(S)}`, which converts from version N to N+1. Steps run **in sequence**, on a **copy**, and a step is never skipped (a missing step is an error, not a guess).
* Before converting, the original copy is kept (`smollspenda4:pre<N>`). If a step fails, the data stays as it was, the error goes to the log and an alert appears: nothing is lost silently.
* **A backup newer than the app** (or data from a newer version): the app refuses to mix or save it (read-only) until you update.
* The same path serves restoring old backups and data that arrives through sync.
* **Renamed storage keys (v0.36):** the former working name `casa` became `smollspenda` in storage keys (`casa4` → `smollspenda4`, `casa-*` → `smollspenda-*`), file names and the Android package. On first start the app moves any legacy `casa…` browser keys to the new names, and restoring a backup made before the rename maps the old keys. Backup files with `"app":"casa"` still import.

### Rule for Developers
Did the shape of the data change? (1) bump `SCHEMA`; (2) write the step in `MIGS`; (3) add the test in `tests/t_migrate.mjs`; (4) update the table above and `UPGMIN` (`src/modules/upgrade-compat.js`) if the oldest version that can be installed over has changed.
From v1.0 this is mandatory in every release.

## Sync Between Versions
`sch` is not synced (it is local). Members on different versions keep exchanging lists and entries; before an architecture change, update all the phones of the household.

**v0.51:** invitations changed format (`SMOLL2`, `REQ2`, `WEL2`): the phone that invites and the one that joins must both be on v0.51 or later; an old invitation is refused with a message. A phone replacement writes a new kind of entry (`swap`) in the member list: update every phone of the household before using it, otherwise older phones stop syncing the member list until they update. The data schema stays 12.

**v0.99 (data schema 13):** accounts and piggy banks have fixed numbers. The app converts by itself and keeps a copy. Update every phone of the household on the same day and create no piggy bank until all are done: a phone still on an older version shows entries of new piggy banks without their name, and money moved between two as a plain withdrawal, until it updates. Nothing is lost or changed by that.

## Checked upgrade paths
`node tools/upgrade_check.cjs <old www/index.html>` builds data in an older version, opens the same browser profile with the current build and then restores the old version's backup in a clean install. Checked: v0.40.3 → v0.50.0 (same data schema 12): every entry, list item, product, person and setting kept, every screen opens, entries open for editing, no error logged; the old backup restores through the new Restore flow. v0.98.1 → v0.99.0 (schema 12 → 13): a household with imported history, corrections, a savings plan, split payments and an archived piggy bank keeps every balance, month total, plan and tithe, on the same phone and from a backup.
**Installing over only works if the new APK is signed with the same key as the installed one.** A "test" APK (built without the signing secrets) uses a throwaway debug key: Android then refuses with "App not installed". In that case: export a backup, keep a copy outside the phone (cloud or computer), uninstall, install the new version, restore the file.
